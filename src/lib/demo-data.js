// The demo account's sample data. Used by the app and by scripts/seed-demo.mjs, which
// runs with plain Node, so the imports are relative with .js.
import { createHash } from "node:crypto";
import { ObjectId } from "mongodb";
import { getDailyLogsCollection, getDailyTasksCollection } from "./daily-db.js";
import { addDays, getDhakaToday } from "./dates.js";
import { client, getDb } from "./db.js";
import { getPlanEnd } from "./plans.js";
import { getPlanEntriesCollection, getPlansCollection } from "./plans-db.js";
import { addDefaultProjects, getProjectsCollection } from "./projects-db.js";
import { getTasksCollection } from "./tasks-db.js";

// The demo user's name. Nobody can change it, so it also proves that an account is the
// demo: refreshDemoData() deletes data, and must never run on a real one.
export const DEMO_NAME = "Demo User";

// In the data below, 0 is today, -1 is yesterday and 1 is tomorrow.

// The daily tasks start this many days ago. It must not change with the day: the start
// date also shows if the data is from today.
const DAILY_DAYS = 45;

const DAILY_TASKS = [
  { title: "Morning walk", time: "06:30", note: "30 minutes in the park" },
  { title: "Practice English for 20 minutes", time: "08:00" },
  { title: "Read 10 pages", time: "21:00" },
  { title: "Plan tomorrow", time: "22:15" },
  { title: "Drink 8 glasses of water", time: null },
];
const ALL_DAILY = [0, 1, 2, 3, 4];

// The daily tasks that were missed, by their place in the list. On other days all are done.
const MISSED = {
  0: [2, 3, 4], // today is not over
  [-1]: [3],
  [-4]: [0],
  [-6]: ALL_DAILY,
  [-9]: [2, 4],
  [-14]: [1],
  [-19]: ALL_DAILY,
  [-23]: [0, 3],
  [-28]: [4],
  [-34]: ALL_DAILY,
  [-37]: [2],
  [-42]: [1, 3],
};

// start is a day, and months is how long it lasts. entries are [day, amount].
const PLANS = [
  {
    key: "guests",
    title: "Get the house ready for guests",
    kind: "tasks",
    start: 0,
    oneDay: true,
  },
  {
    key: "course",
    title: "Finish the web design course",
    note: "One lesson every three weeks.",
    kind: "tasks",
    start: -30,
    months: 3,
  },
  {
    key: "laptop",
    title: "Save money for a new laptop",
    kind: "number",
    target: 60000,
    unit: "taka",
    start: -90,
    months: 6,
    entries: [[-80, 6000], [-52, 5000], [-21, 7000]],
  },
  {
    key: "books",
    title: "Read 12 books",
    kind: "number",
    target: 12,
    unit: "books",
    start: -200,
    months: 12,
    entries: [[-178, 1], [-150, 1], [-121, 1], [-95, 1], [-66, 1], [-37, 1], [-8, 1]],
  },
  {
    key: "districts",
    title: "Visit all 64 districts",
    note: "Next trip: Sylhet and Sunamganj.",
    kind: "number",
    target: 64,
    unit: "districts",
    start: -400,
    entries: [[-390, 3], [-301, 4], [-214, 2], [-118, 5], [-33, 3]],
  },
  {
    key: "walking",
    title: "Walk 100 km in a month",
    kind: "number",
    target: 100,
    unit: "km",
    start: -45,
    months: 1,
    entries: [[-43, 14], [-39, 16], [-35, 15], [-31, 18], [-27, 17], [-23, 13], [-19, 11]],
  },
];

// done is the day a task was finished, and due is its due date
const TASKS = [
  { title: "Send the monthly report", project: "Work", status: "doing", priority: "high", due: -2 },
  { title: "Clean the living room", project: "Home", priority: "high", due: 0, plan: "guests" },
  { title: "Cook dinner for six people", project: "Home", due: 0, plan: "guests" },
  {
    title: "Lesson 3: colors and fonts",
    project: "Study",
    status: "doing",
    due: 2,
    plan: "course",
  },
  { title: "Lesson 4: pages for phones", project: "Study", due: 9, plan: "course" },
  { title: "Book a dentist visit", project: "Health", priority: "low", due: 5 },
  { title: "Buy food for the dinner", project: "Home", priority: "high", done: 0, plan: "guests" },
  { title: "Prepare slides for the team meeting", project: "Work", priority: "high", done: -1 },
  { title: "Lesson 2: layout", project: "Study", done: -2, plan: "course" },
  { title: "Pay the electricity bill", project: "Home", priority: "high", done: -4 },
  { title: "Call the new client", project: "Work", done: -5 },
  { title: "Buy vitamins", project: "Health", priority: "low", done: -7 },
  { title: "Lesson 1: how design works", project: "Study", done: -9, plan: "course" },
  { title: "Fix the kitchen tap", project: "Home", done: -11 },
];

// The same thing always gets the same id, so it can't be saved twice and the address of
// a plan stays the same
function getId(userId, ...parts) {
  const text = ["demo", userId, ...parts].join(":");
  return new ObjectId(createHash("sha256").update(text).digest("hex").slice(0, 24));
}

function getPlanEndDate({ oneDay, months }, startDate) {
  if (oneDay) return startDate;
  return months ? getPlanEnd(startDate, months) : null; // null for a lifetime plan
}

// The rows to save, by collection
function buildData(userId, projects, today, now) {
  const getDate = (day) => (day === undefined ? null : addDays(today, day));
  const getPlanId = (key) => getId(userId, "plan", key);
  const projectIds = new Map(projects.map(({ name, _id }) => [name, _id]));

  // One millisecond apart, because lists are sorted by createdAt
  let count = 0;
  const getCreatedAt = () => new Date(now.getTime() - 60_000 + count++);

  const tasks = TASKS.map(
    ({ title, project, status = "todo", priority = "medium", due, done, plan }, index) => ({
      _id: getId(userId, "task", index),
      userId,
      title,
      note: "",
      status: done === undefined ? status : "done",
      priority,
      projectId: projectIds.get(project),
      planId: plan ? getPlanId(plan) : null,
      dueDate: getDate(due),
      completedDate: getDate(done),
      createdAt: getCreatedAt(),
    }),
  );

  const plans = PLANS.map((plan) => {
    const { key, title, note = "", kind, target = null, unit = "", start } = plan;
    const startDate = getDate(start);
    const endDate = getPlanEndDate(plan, startDate);
    return {
      _id: getPlanId(key),
      userId,
      title,
      note,
      kind,
      target,
      unit,
      startDate,
      endDate,
      createdAt: getCreatedAt(),
    };
  });

  const planEntries = PLANS.flatMap(({ key, entries = [] }) =>
    entries.map(([day, amount], index) => ({
      _id: getId(userId, "entry", key, index),
      userId,
      planId: getPlanId(key),
      amount,
      date: getDate(day),
      createdAt: getCreatedAt(),
    })),
  );

  const dailyTasks = DAILY_TASKS.map(({ title, time, note = "" }, index) => ({
    _id: getId(userId, "daily task", index),
    userId,
    title,
    note,
    time,
    startDate: getDate(-DAILY_DAYS),
    createdAt: getCreatedAt(),
  }));

  const days = Array.from({ length: DAILY_DAYS + 1 }, (_, index) => index - DAILY_DAYS);
  const dailyLogs = days.flatMap((day) =>
    dailyTasks
      .filter((_, index) => !MISSED[day]?.includes(index))
      .map(({ _id: dailyTaskId }) => ({
        _id: getId(userId, "daily log", day, dailyTaskId),
        userId,
        dailyTaskId,
        date: getDate(day),
        createdAt: getCreatedAt(),
      })),
  );

  return { tasks, plans, planEntries, dailyTasks, dailyLogs };
}

// Replaces the demo user's data with data for today in Asia/Dhaka. Does nothing when it
// is already from today, unless force is true. Returns true when it saved new data. now is
// only for testing.
export async function refreshDemoData(user, { force = false, now = new Date() } = {}) {
  if (user.name !== DEMO_NAME) throw new Error("This account is not the demo account.");
  const userId = user.id;
  const today = getDhakaToday(now);

  const dailyTasks = await getDailyTasksCollection();
  const fromToday = { userId, startDate: addDays(today, -DAILY_DAYS) };
  if (!force && (await dailyTasks.findOne(fromToday))) return false;

  await addDefaultProjects(userId);
  const [db, projects, tasks, plans, planEntries, dailyLogs] = await Promise.all([
    getDb(),
    getProjectsCollection(),
    getTasksCollection(),
    getPlansCollection(),
    getPlanEntriesCollection(),
    getDailyLogsCollection(),
  ]);
  const data = buildData(userId, await projects.find({ userId }).toArray(), today, now);

  // One transaction, so nobody sees half of it. When two visitors get here at once,
  // MongoDB makes the second one start again, and then it finds the data.
  return client.withSession((session) =>
    session.withTransaction(async () => {
      if (!force && (await dailyTasks.findOne(fromToday, { session }))) return false;

      const collections = { tasks, plans, planEntries, dailyTasks, dailyLogs };
      for (const [name, collection] of Object.entries(collections)) {
        await collection.deleteMany({ userId }, { session });
        await collection.insertMany(data[name], { session });
      }
      // Every visitor adds a login record. Remove the ones that have ended.
      await db
        .collection("session")
        .deleteMany({ userId: new ObjectId(userId), expiresAt: { $lt: new Date() } }, { session });
      return true;
    }),
  );
}
