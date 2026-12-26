// Relative imports with .js, because scripts/seed-demo.mjs runs this file with plain Node
import { getDb } from "./db.js";

let plansIndex;
let entriesIndex;

// The "plans" collection:
// { userId (string), title, note, kind: "tasks" | "number", target (or null for
//   tasks), unit ("" for tasks), startDate and endDate ("YYYY-MM-DD"), createdAt }
export async function getPlansCollection() {
  const collection = (await getDb()).collection("plans");

  // Once per server start. MongoDB does nothing if the index already exists.
  plansIndex ??= collection.createIndex({ userId: 1, endDate: 1 }).catch((error) => {
    plansIndex = undefined; // try again next time
    throw error;
  });
  await plansIndex;

  return collection;
}

// The "planEntries" collection, for number plans:
// { userId (string), planId, amount, date ("YYYY-MM-DD"), createdAt }
export async function getPlanEntriesCollection() {
  const collection = (await getDb()).collection("planEntries");

  entriesIndex ??= collection.createIndex({ userId: 1, planId: 1, date: 1 }).catch((error) => {
    entriesIndex = undefined;
    throw error;
  });
  await entriesIndex;

  return collection;
}
