import "server-only";
import { getDailyLogsCollection, getDailyTasksCollection } from "@/lib/daily-db";
import { addDays, addMonths, countDays, getDhakaToday } from "@/lib/dates";
import { requireUser } from "@/lib/session";

// Earliest time first, and tasks without a time last
function compareTimes(a, b) {
  if (a.time === b.time) return 0; // keeps the order they were added in
  if (!a.time) return 1;
  if (!b.time) return -1;
  return a.time < b.time ? -1 : 1;
}

// Plain values only, so they can be passed to client components
function toPlainTask({ _id, title, note, time }, isDone) {
  return { id: _id.toString(), title, note, time, isDone };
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

  return taskRows
    .sort(compareTimes)
    .map((task) => toPlainTask(task, doneIds.has(task._id.toString())));
}

// For the calendar of one month ("2026-12"): how many daily tasks each day had, and how
// many of them were done. Days after today have none. firstMonth is the month of the
// user's first daily task, or null without any.
export async function getDailyMonth(month) {
  const { id: userId } = await requireUser();
  const today = getDhakaToday();
  const firstDay = `${month}-01`;
  const lastDay = addDays(addMonths(firstDay, 1), -1);
  const [tasks, logs] = await Promise.all([getDailyTasksCollection(), getDailyLogsCollection()]);

  const [taskRows, logRows] = await Promise.all([
    tasks.find({ userId }, { projection: { startDate: 1 } }).sort({ startDate: 1 }).toArray(),
    logs.find({ userId, date: { $gte: firstDay, $lte: lastDay } }).toArray(),
  ]);
  const doneKeys = new Set(logRows.map(({ date, dailyTaskId }) => `${date} ${dailyTaskId}`));

  const days = Array.from({ length: countDays(firstDay, lastDay) }, (_, index) => {
    const date = addDays(firstDay, index);
    const dayTasks = date > today ? [] : taskRows.filter(({ startDate }) => startDate <= date);
    return {
      date,
      count: dayTasks.length,
      doneCount: dayTasks.filter(({ _id }) => doneKeys.has(`${date} ${_id}`)).length,
    };
  });

  return { days, firstMonth: taskRows[0]?.startDate.slice(0, 7) ?? null };
}

const MISSED_DAYS = 7; // how many days before today are checked

// For the overview page: how many daily tasks are done today, and the ones that
// weren't done on the days before. Days that missed nothing are left out.
export async function getDailyOverview() {
  const { id: userId } = await requireUser();
  const today = getDhakaToday();
  const [tasks, logs] = await Promise.all([getDailyTasksCollection(), getDailyLogsCollection()]);

  const [taskRows, logRows] = await Promise.all([
    tasks
      .find({ userId, startDate: { $lte: today } })
      .sort({ createdAt: 1, _id: 1 })
      .toArray(),
    logs.find({ userId, date: { $gte: addDays(today, -MISSED_DAYS), $lte: today } }).toArray(),
  ]);
  taskRows.sort(compareTimes);

  const doneKeys = new Set(logRows.map(({ date, dailyTaskId }) => `${date} ${dailyTaskId}`));
  const isDone = (task, date) => doneKeys.has(`${date} ${task._id}`);

  // Yesterday first
  const pastDays = Array.from({ length: MISSED_DAYS }, (_, index) => addDays(today, -1 - index));
  const missedDays = pastDays
    .map((date) => ({
      date,
      tasks: taskRows
        .filter((task) => task.startDate <= date && !isDone(task, date))
        .map((task) => toPlainTask(task, false)),
    }))
    .filter((day) => day.tasks.length > 0);

  return {
    yesterday: pastDays[0],
    count: taskRows.length,
    doneCount: taskRows.filter((task) => isDone(task, today)).length,
    missedDays,
  };
}
