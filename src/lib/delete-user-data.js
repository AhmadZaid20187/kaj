import { getDailyLogsCollection, getDailyTasksCollection } from "@/lib/daily-db";
import { client } from "@/lib/db";
import { getPlanEntriesCollection, getPlansCollection } from "@/lib/plans-db";
import { getProjectsCollection } from "@/lib/projects-db";
import { getTasksCollection } from "@/lib/tasks-db";
import { getTimeEntriesCollection } from "@/lib/time-db";

// Deletes everything one user has saved. Better Auth calls this just before it
// deletes the account itself (see auth.js). If you add a collection with a
// userId, add it here too.
export async function deleteUserData(userId) {
  // Without this check, a missing id could match rows that aren't this user's
  if (typeof userId !== "string" || !userId) throw new Error("deleteUserData needs a user id");

  const collections = await Promise.all([
    getTasksCollection(),
    getTimeEntriesCollection(),
    getDailyLogsCollection(),
    getDailyTasksCollection(),
    getPlanEntriesCollection(),
    getPlansCollection(),
    getProjectsCollection(),
  ]);

  // One transaction: all of it is deleted, or none of it
  await client.withSession((session) =>
    session.withTransaction(async () => {
      for (const collection of collections) await collection.deleteMany({ userId }, { session });
    }),
  );
}
