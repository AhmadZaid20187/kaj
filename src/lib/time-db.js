import { getDb } from "@/lib/db";

let indexPromise;

// The "timeEntries" collection, what a user spent time on:
// { userId (string), date ("YYYY-MM-DD"), title, minutes (1 to 1440),
//   kind: "useful" | "rest" | "wasted", projectId (ObjectId, or null; only useful time
//   can have one), createdAt }
export async function getTimeEntriesCollection() {
  const collection = (await getDb()).collection("timeEntries");

  // Once per server start. MongoDB does nothing if the indexes already exist.
  indexPromise ??= collection
    .createIndexes([{ key: { userId: 1, date: 1 } }, { key: { userId: 1, projectId: 1 } }])
    .catch((error) => {
      indexPromise = undefined; // try again next time
      throw error;
    });
  await indexPromise;

  return collection;
}
