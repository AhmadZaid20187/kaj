import "server-only";
import { ObjectId } from "mongodb";
import { addDays, getDhakaToday } from "@/lib/dates";
import { requireUser } from "@/lib/session";
import { NO_PROJECT } from "@/lib/task-filters";
import { TASK_PRIORITIES } from "@/lib/tasks";
import { getTasksCollection } from "@/lib/tasks-db";

const PRIORITY_ORDER = Object.keys(TASK_PRIORITIES); // high first

// Earliest due date first and no due date last, then high priority first
export function compareOpenTasks(a, b) {
  if (a.dueDate !== b.dueDate) {
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate < b.dueDate ? -1 : 1;
  }
  return PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority);
}

// Plain values only, so they can be passed to client components
export function toPlainTask(task) {
  const { _id, title, note, status, priority, projectId, planId, dueDate, completedDate } = task;
  return {
    id: _id.toString(),
    title,
    note,
    status,
    priority,
    projectId: projectId?.toString() ?? null,
    planId: planId?.toString() ?? null,
    dueDate,
    completedDate,
  };
}

// So "50%" or "a.b" is searched as typed, not as a regex pattern
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// The MongoDB conditions for all filters but the status
function getConditions({ q, priority, project, due }) {
  const conditions = {};
  if (q) {
    const search = { $regex: escapeRegex(q), $options: "i" };
    conditions.$or = [{ title: search }, { note: search }];
  }
  if (priority) conditions.priority = priority;
  if (project) conditions.projectId = project === NO_PROJECT ? null : new ObjectId(project);

  const today = getDhakaToday();
  if (due === "late") conditions.dueDate = { $lt: today };
  if (due === "today") conditions.dueDate = today;
  if (due === "week") conditions.dueDate = { $gte: today, $lte: addDays(today, 6) };
  if (due === "none") conditions.dueDate = null;
  return conditions;
}

// The signed-in user's open tasks, latest done tasks, and how many are done in all.
// filters come from parseFilters().
export async function getTasks({ filters, doneLimit }) {
  const { id: userId } = await requireUser();
  const collection = await getTasksCollection();
  const where = { userId, ...getConditions(filters) };

  // A done task is never late
  const isShown = (status) =>
    (!filters.status || filters.status === status) && !(status === "done" && filters.due === "late");
  const openWhere = { ...where, status: { $in: ["todo", "doing"].filter(isShown) } };
  const doneWhere = { ...where, status: { $in: ["done"].filter(isShown) } };

  const [openTasks, doneTasks, doneCount, anyTask] = await Promise.all([
    collection
      .find(openWhere)
      .sort({ createdAt: 1, _id: 1 })
      .toArray(),
    collection
      .find(doneWhere)
      .sort({ completedDate: -1, createdAt: -1, _id: -1 })
      .limit(doneLimit)
      .toArray(),
    collection.countDocuments(doneWhere),
    collection.findOne({ userId }, { projection: { _id: 1 } }),
  ]);

  return {
    openTasks: openTasks.sort(compareOpenTasks).map(toPlainTask),
    doneTasks: doneTasks.map(toPlainTask),
    doneCount,
    hasTasks: anyTask !== null, // without the filters
  };
}

// All tasks of one of the user's plans, in the order they were added
export async function getPlanTasks(planId) {
  const { id: userId } = await requireUser();
  const collection = await getTasksCollection();
  const tasks = await collection
    .find({ userId, planId: new ObjectId(planId) })
    .sort({ createdAt: 1, _id: 1 })
    .toArray();
  return tasks.map(toPlainTask);
}
