"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { formatDate, getDhakaToday } from "@/lib/dates";
import { client } from "@/lib/db";
import {
  PLAN_KINDS, PLAN_NOTE_MAX, PLAN_NUMBER_DIGITS, PLAN_TITLE_MAX, PLAN_UNIT_MAX, getPlanDatesError,
} from "@/lib/plans";
import { getPlanEntriesCollection, getPlansCollection } from "@/lib/plans-db";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { getTasksCollection } from "@/lib/tasks-db";
import { dateSchema, idSchema, lineSchema, noteSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId sent by the browser is never used.
// Each action returns { ok: true } or { error: "message for the user" }.

const planId = idSchema("This plan is not valid.");
const entryId = idSchema("This entry is not valid.");
const kindSchema = z.enum(Object.keys(PLAN_KINDS), "Choose how to count progress.");

// The number text the user typed, turned into a number
const wholeNumberSchema = (message) =>
  z
    .string(message)
    .trim()
    .regex(new RegExp(`^\\d{1,${PLAN_NUMBER_DIGITS}}$`), message)
    .transform(Number)
    .refine((number) => number > 0, message);

const tasksPlanSchema = z.object({
  title: lineSchema(
    PLAN_TITLE_MAX,
    "Enter a goal.",
    `Use ${PLAN_TITLE_MAX} characters or fewer in the goal.`,
  ),
  startDate: dateSchema("Choose a valid start date."),
  endDate: dateSchema("Choose a valid end date."),
  note: noteSchema(PLAN_NOTE_MAX),
});

const numberPlanSchema = tasksPlanSchema.extend({
  target: wholeNumberSchema("Enter the number to reach, as a whole number above 0."),
  unit: lineSchema(
    PLAN_UNIT_MAX,
    "Enter what you count, such as books.",
    `Use ${PLAN_UNIT_MAX} characters or fewer for what you count.`,
  ),
});

const entrySchema = z.object({
  planId,
  amount: wholeNumberSchema("Enter a whole number above 0."),
  date: dateSchema("Choose a valid date."),
});

const SAVE_ERROR = { error: "Couldn't save the plan. Please try again." };
const NOT_FOUND_ERROR = { error: "This plan no longer exists." };

// Returns { details } to save, or { error }
function parseDetails(input, kind) {
  const schema = kind === "number" ? numberPlanSchema : tasksPlanSchema;
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const error = getPlanDatesError(parsed.data.startDate, parsed.data.endDate);
  if (error) return { error };
  return { details: { target: null, unit: "", ...parsed.data } };
}

export async function createPlan(input) {
  const user = await requireUser();
  const kind = kindSchema.safeParse(input?.kind);
  if (!kind.success) return { error: kind.error.issues[0].message };
  const { details, error } = parseDetails(input, kind.data);
  if (error) return { error };

  try {
    const collection = await getPlansCollection();
    await collection.insertOne({
      userId: user.id,
      kind: kind.data,
      ...details,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Creating a plan failed:", error);
    return SAVE_ERROR;
  }

  refreshPages();
  return { ok: true };
}

export async function updatePlan(input) {
  const user = await requireUser();
  const id = planId.safeParse(input?.id);
  if (!id.success) return { error: id.error.issues[0].message };

  const _id = new ObjectId(id.data);
  try {
    const collection = await getPlansCollection();
    const plan = await collection.findOne({ _id, userId: user.id });
    if (!plan) return NOT_FOUND_ERROR;

    // The saved kind, not one from the browser: it can't be changed
    const { details, error } = parseDetails(input, plan.kind);
    if (error) return { error };

    // Every entry must stay inside the plan's dates
    const entries = await getPlanEntriesCollection();
    const outside = await entries.countDocuments({
      userId: user.id,
      planId: _id,
      $or: [{ date: { $lt: details.startDate } }, { date: { $gt: details.endDate } }],
    });
    if (outside > 0) {
      return {
        error: `${outside === 1 ? "1 amount you added is" : `${outside} amounts you added are`} outside these dates. Choose other dates, or delete ${outside === 1 ? "it" : "them"} first.`,
      };
    }

    const result = await collection.updateOne({ _id, userId: user.id }, { $set: details });
    if (result.matchedCount === 0) return NOT_FOUND_ERROR;
  } catch (error) {
    console.error("Updating a plan failed:", error);
    return SAVE_ERROR;
  }

  refreshPages();
  return { ok: true };
}

// Deletes the plan and its entries. Its tasks stay, without a plan.
export async function deletePlan(id) {
  const user = await requireUser();
  const parsed = planId.safeParse(id);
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
    return { error: "Couldn't delete the plan. Please try again." };
  }

  refreshPages();
  return { ok: true };
}

export async function createPlanEntry(input) {
  const user = await requireUser();
  const parsed = entrySchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { amount, date } = parsed.data;
  const _id = new ObjectId(parsed.data.planId);
  try {
    const plans = await getPlansCollection();
    const plan = await plans.findOne({ _id, userId: user.id, kind: "number" });
    if (!plan) return NOT_FOUND_ERROR;

    if (date > getDhakaToday()) return { error: "The date can't be in the future." };
    if (date < plan.startDate || date > plan.endDate) {
      return {
        error: `Choose a date from ${formatDate(plan.startDate)} to ${formatDate(plan.endDate)}.`,
      };
    }

    const entries = await getPlanEntriesCollection();
    await entries.insertOne({ userId: user.id, planId: _id, amount, date, createdAt: new Date() });
  } catch (error) {
    console.error("Adding a plan entry failed:", error);
    return { error: "Couldn't add this. Please try again." };
  }

  refreshPages();
  return { ok: true };
}

export async function deletePlanEntry(id) {
  const user = await requireUser();
  const parsed = entryId.safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const entries = await getPlanEntriesCollection();
    // Deleting one that is already gone counts as done
    await entries.deleteOne({ _id: new ObjectId(parsed.data), userId: user.id });
  } catch (error) {
    console.error("Deleting a plan entry failed:", error);
    return { error: "Couldn't delete this. Please try again." };
  }

  refreshPages();
  return { ok: true };
}
