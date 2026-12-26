"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDhakaToday } from "@/lib/dates";
import { getDemoError, isDemoUser } from "@/lib/demo";
import { getT } from "@/lib/language";
import { getPlansCollection } from "@/lib/plans-db";
import { getProjectsCollection } from "@/lib/projects-db";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { TASK_NOTE_MAX, TASK_PRIORITIES, TASK_STATUSES } from "@/lib/tasks";
import { getTasksCollection } from "@/lib/tasks-db";
import { dateSchema, idSchema, noteSchema, taskTitleSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId or completedDate sent by the browser is
// never used. Each action returns { ok: true } or { error: "message for the user" }.

// The rules are functions, because their messages are in the user's language.

const getIdSchema = (t) => idSchema(t("This task is not valid."));
const getStatusSchema = (t) => z.enum(Object.keys(TASK_STATUSES), t("Choose a status."));

const getCreateSchema = (t) =>
  z.object({
    title: taskTitleSchema(t),
    note: noteSchema(TASK_NOTE_MAX, t),
    status: getStatusSchema(t),
    priority: z.enum(Object.keys(TASK_PRIORITIES), t("Choose a priority.")),
    projectId: idSchema(t("Choose a project.")).nullable(),
    planId: idSchema(t("Choose a plan.")).nullable(),
    dueDate: dateSchema(t("Choose a valid date.")).nullable(),
  });

const getUpdateSchema = (t) => getCreateSchema(t).extend({ id: getIdSchema(t) });

const getSetStatusSchema = (t) => z.object({ id: getIdSchema(t), status: getStatusSchema(t) });

const getSaveError = (t) => ({ error: t("Couldn't save the task. Please try again.") });
const getProjectError = (t) => ({ error: t("Choose one of your projects.") });
const getPlanError = (t) => ({
  error: t("Choose one of your plans that counts finished tasks."),
});
const getNotFoundError = (t) => ({ error: t("This task no longer exists.") });

// The project must be this user's own. No project is fine too.
async function isProjectAllowed(userId, projectId) {
  if (!projectId) return true;
  const projects = await getProjectsCollection();
  return Boolean(await projects.findOne({ _id: projectId, userId }));
}

// The plan must be this user's own and count finished tasks. No plan is fine too.
async function isPlanAllowed(userId, planId) {
  if (!planId) return true;
  const plans = await getPlansCollection();
  return Boolean(await plans.findOne({ _id: planId, userId, kind: "tasks" }));
}

// For an update: a task that was already done keeps its date, a task that becomes
// done gets today, and an open task has none. MongoDB reads the old status itself,
// so two updates at the same time can't mix up the date.
function getCompletedDateUpdate(status) {
  if (status !== "done") return null;
  const today = getDhakaToday();
  return {
    $cond: [{ $eq: ["$status", "done"] }, { $ifNull: ["$completedDate", today] }, today],
  };
}

export async function createTask(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getCreateSchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { title, note, status, priority, dueDate } = parsed.data;
  const projectId = parsed.data.projectId && new ObjectId(parsed.data.projectId);
  const planId = parsed.data.planId && new ObjectId(parsed.data.planId);
  try {
    if (!(await isProjectAllowed(user.id, projectId))) return getProjectError(t);
    if (!(await isPlanAllowed(user.id, planId))) return getPlanError(t);
    const collection = await getTasksCollection();
    await collection.insertOne({
      userId: user.id,
      title,
      note,
      status,
      priority,
      projectId,
      planId,
      dueDate,
      completedDate: status === "done" ? getDhakaToday() : null,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Creating a task failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

export async function updateTask(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getUpdateSchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, title, note, status, priority, dueDate } = parsed.data;
  const projectId = parsed.data.projectId && new ObjectId(parsed.data.projectId);
  const planId = parsed.data.planId && new ObjectId(parsed.data.planId);
  try {
    if (!(await isProjectAllowed(user.id, projectId))) return getProjectError(t);
    if (!(await isPlanAllowed(user.id, planId))) return getPlanError(t);
    const collection = await getTasksCollection();
    // The [ ] lets the update read the old status. $literal keeps text that starts
    // with "$" as text.
    const result = await collection.updateOne({ _id: new ObjectId(id), userId: user.id }, [
      {
        $set: {
          title: { $literal: title },
          note: { $literal: note },
          status,
          priority,
          projectId,
          planId,
          dueDate,
          completedDate: getCompletedDateUpdate(status),
        },
      },
    ]);
    if (result.matchedCount === 0) return getNotFoundError(t);
  } catch (error) {
    console.error("Updating a task failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

// For the tick box
export async function setTaskStatus(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getSetStatusSchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, status } = parsed.data;
  try {
    const collection = await getTasksCollection();
    const result = await collection.updateOne({ _id: new ObjectId(id), userId: user.id }, [
      { $set: { status, completedDate: getCompletedDateUpdate(status) } },
    ]);
    if (result.matchedCount === 0) return getNotFoundError(t);
  } catch (error) {
    console.error("Changing a task's status failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

export async function deleteTask(id) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getIdSchema(t).safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const collection = await getTasksCollection();
    // Deleting one that is already gone counts as done
    await collection.deleteOne({ _id: new ObjectId(parsed.data), userId: user.id });
  } catch (error) {
    console.error("Deleting a task failed:", error);
    return { error: t("Couldn't delete the task. Please try again.") };
  }

  refreshPages();
  return { ok: true };
}
