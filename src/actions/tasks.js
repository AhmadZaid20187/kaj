"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDhakaToday } from "@/lib/dates";
import { getPlansCollection } from "@/lib/plans-db";
import { getProjectsCollection } from "@/lib/projects-db";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { TASK_NOTE_MAX, TASK_PRIORITIES, TASK_STATUSES, TASK_TITLE_MAX } from "@/lib/tasks";
import { getTasksCollection } from "@/lib/tasks-db";
import { dateSchema, idSchema, lineSchema, noteSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId or completedDate sent by the browser is
// never used. Each action returns { ok: true } or { error: "message for the user" }.

const taskId = idSchema("This task is not valid.");
const statusSchema = z.enum(Object.keys(TASK_STATUSES), "Choose a status.");

const createSchema = z.object({
  title: lineSchema(
    TASK_TITLE_MAX,
    "Enter a title.",
    `Use ${TASK_TITLE_MAX} characters or fewer in the title.`,
  ),
  note: noteSchema(TASK_NOTE_MAX),
  status: statusSchema,
  priority: z.enum(Object.keys(TASK_PRIORITIES), "Choose a priority."),
  projectId: idSchema("Choose a project.").nullable(),
  planId: idSchema("Choose a plan.").nullable(),
  dueDate: dateSchema("Choose a valid date.").nullable(),
});

const updateSchema = createSchema.extend({ id: taskId });
const setStatusSchema = z.object({ id: taskId, status: statusSchema });

const SAVE_ERROR = { error: "Couldn't save the task. Please try again." };
const PROJECT_ERROR = { error: "Choose one of your projects." };
const PLAN_ERROR = { error: "Choose one of your plans that counts finished tasks." };
const NOT_FOUND_ERROR = { error: "This task no longer exists." };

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
  const parsed = createSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { title, note, status, priority, dueDate } = parsed.data;
  const projectId = parsed.data.projectId && new ObjectId(parsed.data.projectId);
  const planId = parsed.data.planId && new ObjectId(parsed.data.planId);
  try {
    if (!(await isProjectAllowed(user.id, projectId))) return PROJECT_ERROR;
    if (!(await isPlanAllowed(user.id, planId))) return PLAN_ERROR;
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
    return SAVE_ERROR;
  }

  refreshPages();
  return { ok: true };
}

export async function updateTask(input) {
  const user = await requireUser();
  const parsed = updateSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, title, note, status, priority, dueDate } = parsed.data;
  const projectId = parsed.data.projectId && new ObjectId(parsed.data.projectId);
  const planId = parsed.data.planId && new ObjectId(parsed.data.planId);
  try {
    if (!(await isProjectAllowed(user.id, projectId))) return PROJECT_ERROR;
    if (!(await isPlanAllowed(user.id, planId))) return PLAN_ERROR;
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
    if (result.matchedCount === 0) return NOT_FOUND_ERROR;
  } catch (error) {
    console.error("Updating a task failed:", error);
    return SAVE_ERROR;
  }

  refreshPages();
  return { ok: true };
}

// For the tick box
export async function setTaskStatus(input) {
  const user = await requireUser();
  const parsed = setStatusSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, status } = parsed.data;
  try {
    const collection = await getTasksCollection();
    const result = await collection.updateOne({ _id: new ObjectId(id), userId: user.id }, [
      { $set: { status, completedDate: getCompletedDateUpdate(status) } },
    ]);
    if (result.matchedCount === 0) return NOT_FOUND_ERROR;
  } catch (error) {
    console.error("Changing a task's status failed:", error);
    return SAVE_ERROR;
  }

  refreshPages();
  return { ok: true };
}

export async function deleteTask(id) {
  const user = await requireUser();
  const parsed = taskId.safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const collection = await getTasksCollection();
    // Deleting one that is already gone counts as done
    await collection.deleteOne({ _id: new ObjectId(parsed.data), userId: user.id });
  } catch (error) {
    console.error("Deleting a task failed:", error);
    return { error: "Couldn't delete the task. Please try again." };
  }

  refreshPages();
  return { ok: true };
}
