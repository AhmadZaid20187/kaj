"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { formatDate, getDhakaToday } from "@/lib/dates";
import { client } from "@/lib/db";
import { getDemoError, isDemoUser } from "@/lib/demo";
import { toEnglishDigits } from "@/lib/i18n";
import { getLanguage, getT } from "@/lib/language";
import {
  PLAN_KINDS, PLAN_NOTE_MAX, PLAN_NUMBER_DIGITS, PLAN_TASKS_MAX, PLAN_TITLE_MAX, PLAN_UNIT_MAX,
  getPlanDatesError,
} from "@/lib/plans";
import { getPlanEntriesCollection, getPlansCollection } from "@/lib/plans-db";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { getTasksCollection } from "@/lib/tasks-db";
import { dateSchema, idSchema, lineSchema, noteSchema, taskTitleSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId sent by the browser is never used.
// Each action returns { ok: true } or { error: "message for the user" }.

// The rules are functions, because their messages are in the user's language.

const getPlanIdSchema = (t) => idSchema(t("This plan is not valid."));
const getEntryIdSchema = (t) => idSchema(t("This entry is not valid."));
const getKindSchema = (t) => z.enum(Object.keys(PLAN_KINDS), t("Choose how to count progress."));

// The number text the user typed, turned into a number. Bangla digits are fine too.
const wholeNumberSchema = (message) =>
  z
    .string(message)
    .transform((text) => toEnglishDigits(text).trim())
    .pipe(z.string().regex(new RegExp(`^\\d{1,${PLAN_NUMBER_DIGITS}}$`), message))
    .transform(Number)
    .refine((number) => number > 0, message);

const getTasksPlanSchema = (t) =>
  z.object({
    title: lineSchema(
      PLAN_TITLE_MAX,
      t("Enter a goal."),
      t("Use {max} characters or fewer in the goal.", { max: PLAN_TITLE_MAX }),
    ),
    startDate: dateSchema(t("Choose a valid start date.")),
    endDate: dateSchema(t("Choose a valid end date.")).nullable(), // null for a lifetime plan
    note: noteSchema(PLAN_NOTE_MAX, t),
  });

const getNumberPlanSchema = (t) =>
  getTasksPlanSchema(t).extend({
    target: wholeNumberSchema(t("Enter the number to reach, as a whole number above 0.")),
    unit: lineSchema(
      PLAN_UNIT_MAX,
      t("Enter what you count, such as books."),
      t("Use {max} characters or fewer for what you count.", { max: PLAN_UNIT_MAX }),
    ),
  });

// The tasks written in the form of a new plan. Pages from before this was added send none.
const getNewTasksSchema = (t) =>
  z
    .array(
      z.object({
        title: taskTitleSchema(t),
        isDone: z.boolean(t("Choose done or not done.")),
      }),
      t("The tasks are not valid."),
    )
    .max(PLAN_TASKS_MAX, t("Add {max} tasks or fewer.", { max: PLAN_TASKS_MAX }))
    .default([]);

const getEntrySchema = (t) =>
  z.object({
    planId: getPlanIdSchema(t),
    amount: wholeNumberSchema(t("Enter a whole number above 0.")),
    date: dateSchema(t("Choose a valid date.")),
  });

const getSaveError = (t) => ({ error: t("Couldn't save the plan. Please try again.") });
const getNotFoundError = (t) => ({ error: t("This plan no longer exists.") });

// Returns { details } to save, or { error }
function parseDetails(input, kind, language, t) {
  const schema = kind === "number" ? getNumberPlanSchema(t) : getTasksPlanSchema(t);
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const error = getPlanDatesError(parsed.data, language, t);
  if (error) return { error };
  return { details: { target: null, unit: "", ...parsed.data } };
}

export async function createPlan(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const kind = getKindSchema(t).safeParse(input?.kind);
  if (!kind.success) return { error: kind.error.issues[0].message };
  const { details, error } = parseDetails(input, kind.data, await getLanguage(), t);
  if (error) return { error };
  // A number plan has no tasks
  const newTasks = getNewTasksSchema(t).safeParse(kind.data === "tasks" ? input.tasks : []);
  if (!newTasks.success) return { error: newTasks.error.issues[0].message };

  const planId = new ObjectId();
  const createdAt = new Date();
  const plan = { _id: planId, userId: user.id, kind: kind.data, ...details, createdAt };
  const taskRows = newTasks.data.map(({ title, isDone }) => ({
    _id: new ObjectId(), // each one is higher, so the tasks keep their order
    userId: user.id,
    title,
    note: "",
    status: isDone ? "done" : "todo",
    priority: "medium",
    projectId: null,
    planId,
    dueDate: null,
    completedDate: isDone ? getDhakaToday() : null,
    createdAt,
  }));

  try {
    const [plans, tasks] = await Promise.all([getPlansCollection(), getTasksCollection()]);
    // One transaction: the plan and its tasks, or nothing
    await client.withSession((session) =>
      session.withTransaction(async () => {
        await plans.insertOne(plan, { session });
        if (taskRows.length > 0) await tasks.insertMany(taskRows, { session });
      }),
    );
  } catch (error) {
    console.error("Creating a plan failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

export async function updatePlan(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const id = getPlanIdSchema(t).safeParse(input?.id);
  if (!id.success) return { error: id.error.issues[0].message };

  const _id = new ObjectId(id.data);
  try {
    const collection = await getPlansCollection();
    const plan = await collection.findOne({ _id, userId: user.id });
    if (!plan) return getNotFoundError(t);

    // The saved kind, not one from the browser: it can't be changed
    const { details, error } = parseDetails(input, plan.kind, await getLanguage(), t);
    if (error) return { error };

    // Every entry must stay inside the plan's dates
    const { startDate, endDate } = details;
    const outsideDates = [{ date: { $lt: startDate } }];
    if (endDate !== null) outsideDates.push({ date: { $gt: endDate } });
    const entries = await getPlanEntriesCollection();
    const outside = await entries.countDocuments({
      userId: user.id,
      planId: _id,
      $or: outsideDates,
    });
    if (outside > 0) {
      return {
        error:
          outside === 1
            ? t(
                "1 amount you added is outside these dates. Choose other dates, or delete it first.",
              )
            : t(
                "{count} amounts you added are outside these dates. Choose other dates, or delete them first.",
                { count: outside },
              ),
      };
    }

    const result = await collection.updateOne({ _id, userId: user.id }, { $set: details });
    if (result.matchedCount === 0) return getNotFoundError(t);
  } catch (error) {
    console.error("Updating a plan failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

// Deletes the plan and its entries. Its tasks stay, without a plan.
export async function deletePlan(id) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getPlanIdSchema(t).safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const _id = new ObjectId(parsed.data);
  const ofPlan = { userId: user.id, planId: _id };
  try {
    const [plans, entries, tasks] = await Promise.all([
      getPlansCollection(),
      getPlanEntriesCollection(),
      getTasksCollection(),
    ]);
    // One transaction: all of it happens, or none of it
    await client.withSession((session) =>
      session.withTransaction(async () => {
        await tasks.updateMany(ofPlan, { $set: { planId: null } }, { session });
        await entries.deleteMany(ofPlan, { session });
        // Deleting one that is already gone counts as done
        await plans.deleteOne({ _id, userId: user.id }, { session });
      }),
    );
  } catch (error) {
    console.error("Deleting a plan failed:", error);
    return { error: t("Couldn't delete the plan. Please try again.") };
  }

  refreshPages();
  return { ok: true };
}

export async function createPlanEntry(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getEntrySchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { amount, date } = parsed.data;
  const _id = new ObjectId(parsed.data.planId);
  try {
    const plans = await getPlansCollection();
    const plan = await plans.findOne({ _id, userId: user.id, kind: "number" });
    if (!plan) return getNotFoundError(t);

    if (date > getDhakaToday()) {
      return { error: t("The date can't be in the future.") };
    }
    const { startDate, endDate } = plan;
    if (date < startDate || (endDate !== null && date > endDate)) {
      const language = await getLanguage();
      const start = formatDate(startDate, language);
      return {
        error:
          endDate === null
            ? t("Choose {date} or a later date.", { date: start })
            : t("Choose a date from {start} to {end}.", {
                start,
                end: formatDate(endDate, language),
              }),
      };
    }

    const entries = await getPlanEntriesCollection();
    await entries.insertOne({ userId: user.id, planId: _id, amount, date, createdAt: new Date() });
  } catch (error) {
    console.error("Adding a plan entry failed:", error);
    return { error: t("Couldn't add this. Please try again.") };
  }

  refreshPages();
  return { ok: true };
}

export async function deletePlanEntry(id) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getEntryIdSchema(t).safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const entries = await getPlanEntriesCollection();
    // Deleting one that is already gone counts as done
    await entries.deleteOne({ _id: new ObjectId(parsed.data), userId: user.id });
  } catch (error) {
    console.error("Deleting a plan entry failed:", error);
    return { error: t("Couldn't delete this. Please try again.") };
  }

  refreshPages();
  return { ok: true };
}
