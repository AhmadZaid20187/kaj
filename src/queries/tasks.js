import "server-only";
import { requireUser } from "@/lib/session";
import { TASK_PRIORITIES } from "@/lib/tasks";
import { getTasksCollection } from "@/lib/tasks-db";

const DONE_LIMIT = 20;

const PRIORITY_ORDER = Object.keys(TASK_PRIORITIES); // high first

// Earliest due date first and no due date last, then high priority first
function compareOpenTasks(a, b) {
  if (a.dueDate !== b.dueDate) {
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return a.dueDate < b.dueDate ? -1 : 1;
  }
  return PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority);
}

// Plain values only, so they can be passed to client components
function toPlainTask({ _id, title, note, status, priority, projectId, dueDate, completedDate }) {
  return {
    id: _id.toString(),
    title,
    note,
    status,
    priority,
    projectId: projectId?.toString() ?? null,
    dueDate,
    completedDate,
  };
}

// The signed-in user's open tasks, latest done tasks, and how many are done in all
export async function getTasks() {
  const { id: userId } = await requireUser();
  const collection = await getTasksCollection();

  const [openTasks, doneTasks, doneCount] = await Promise.all([
    collection
      .find({ userId, status: { $in: ["todo", "doing"] } })
      .sort({ createdAt: 1, _id: 1 })
      .toArray(),
    collection
      .find({ userId, status: "done" })
      .sort({ completedDate: -1, createdAt: -1, _id: -1 })
      .limit(DONE_LIMIT)
      .toArray(),
    collection.countDocuments({ userId, status: "done" }),
  ]);

  return {
    openTasks: openTasks.sort(compareOpenTasks).map(toPlainTask),
    doneTasks: doneTasks.map(toPlainTask),
    doneCount,
  };
}
