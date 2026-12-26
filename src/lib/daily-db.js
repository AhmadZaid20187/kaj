// Relative imports with .js, because scripts/seed-demo.mjs runs this file with plain Node
import { getDb } from "./db.js";

let tasksIndex;
let logsIndex;

// The "dailyTasks" collection:
// { userId (string), title, note, time ("HH:mm" or null),
//   startDate ("YYYY-MM-DD"), createdAt }
export async function getDailyTasksCollection() {
  const collection = (await getDb()).collection("dailyTasks");

  // Once per server start. MongoDB does nothing if the index already exists.
  tasksIndex ??= collection.createIndex({ userId: 1, startDate: 1 }).catch((error) => {
    tasksIndex = undefined; // try again next time
    throw error;
  });
  await tasksIndex;

  return collection;
}

// The "dailyLogs" collection, one for each task done on a day:
// { userId (string), dailyTaskId, date ("YYYY-MM-DD"), createdAt }
export async function getDailyLogsCollection() {
  const collection = (await getDb()).collection("dailyLogs");

  // Unique, so a task can't be done twice on one day
  logsIndex ??= collection
    .createIndex({ userId: 1, date: 1, dailyTaskId: 1 }, { unique: true })
    .catch((error) => {
      logsIndex = undefined;
      throw error;
    });
  await logsIndex;

  return collection;
}
