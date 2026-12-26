import "server-only";
import { getDailyLogsCollection, getDailyTasksCollection } from "@/lib/daily-db";
import { requireUser } from "@/lib/session";

// Earliest time first, and tasks without a time last
function compareTimes(a, b) {
  if (a.time === b.time) return 0; // keeps the order they were added in
  if (!a.time) return 1;
  if (!b.time) return -1;
  return a.time < b.time ? -1 : 1;
}

// The signed-in user's daily tasks that had started by this day ("YYYY-MM-DD"),
// each with isDone for that day
export async function getDailyTasks(date) {
  const { id: userId } = await requireUser();
  const [tasks, logs] = await Promise.all([getDailyTasksCollection(), getDailyLogsCollection()]);

  const [taskRows, logRows] = await Promise.all([
    tasks
      .find({ userId, startDate: { $lte: date } })
      .sort({ createdAt: 1, _id: 1 })
      .toArray(),
    logs.find({ userId, date }).toArray(),
  ]);
  const doneIds = new Set(logRows.map(({ dailyTaskId }) => dailyTaskId.toString()));

  // Plain values only, so they can be passed to client components
  return taskRows.sort(compareTimes).map(({ _id, title, note, time }) => {
    const id = _id.toString();
    return { id, title, note, time, isDone: doneIds.has(id) };
  });
}
