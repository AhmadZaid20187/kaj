// Relative imports with .js, because scripts/add-default-projects.mjs runs
// this file with plain Node, which doesn't know the "@/" shortcut.
import { getDb } from "./db.js";
import { DEFAULT_PROJECTS } from "./projects.js";

// Strength 2 ignores upper/lower case: "Study" and "study" are the same name
export const PROJECT_COLLATION = { locale: "en", strength: 2 };

let indexPromise;

// The "projects" collection: { userId (string), name, icon, color, createdAt }
export async function getProjectsCollection() {
  const collection = (await getDb()).collection("projects");

  // Once per server start. MongoDB does nothing if the index already exists.
  indexPromise ??= collection
    .createIndex({ userId: 1, name: 1 }, { unique: true, collation: PROJECT_COLLATION })
    .catch((error) => {
      indexPromise = undefined; // try again next time
      throw error;
    });
  await indexPromise;

  return collection;
}

// For what is saved with a project: it must be this user's own. No project is fine too.
export async function isOwnProject(userId, projectId) {
  if (!projectId) return true;
  const collection = await getProjectsCollection();
  return Boolean(await collection.findOne({ _id: projectId, userId }));
}

// Adds the defaults a user doesn't have yet, so running it twice is safe.
// Returns how many were added.
export async function addDefaultProjects(userId, language = "en") {
  const collection = await getProjectsCollection();
  const createdAt = new Date();

  const result = await collection.bulkWrite(
    DEFAULT_PROJECTS.map(({ names, icon, color }) => ({
      updateOne: {
        filter: { userId, name: names[language] },
        update: { $setOnInsert: { icon, color, createdAt } },
        upsert: true,
        collation: PROJECT_COLLATION,
      },
    })),
    { ordered: false },
  );
  return result.upsertedCount;
}
