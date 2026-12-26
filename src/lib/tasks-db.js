import { getDb } from "@/lib/db";

let indexPromise;

// The "tasks" collection:
// { userId (string), title, note, status: "todo" | "doing" | "done",
//   priority: "high" | "medium" | "low", projectId (ObjectId or null),
//   dueDate and completedDate ("YYYY-MM-DD" or null), createdAt }
export async function getTasksCollection() {
  const collection = (await getDb()).collection("tasks");

  // Once per server start. MongoDB does nothing if the indexes already exist.
  indexPromise ??= collection
    .createIndexes([
      { key: { userId: 1, status: 1, dueDate: 1 } },
      { key: { userId: 1, projectId: 1 } },
    ])
    .catch((error) => {
      indexPromise = undefined; // try again next time
      throw error;
    });
  await indexPromise;

  return collection;
}
