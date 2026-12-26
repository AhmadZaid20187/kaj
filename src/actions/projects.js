"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { PROJECT_COLORS, PROJECT_ICONS, PROJECT_NAME_MAX } from "@/lib/projects";
import { getProjectsCollection } from "@/lib/projects-db";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { getTasksCollection } from "@/lib/tasks-db";
import { idSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId sent by the browser is never used.
// Each action returns { ok: true } or { error: "message for the user" }.

const projectId = idSchema("This project is not valid.");

const createSchema = z.object({
  name: z
    .string("Enter a name.")
    .transform((name) => name.normalize("NFC").replace(/\s+/g, " ").trim())
    .pipe(
      z
        .string()
        .min(1, "Enter a name.")
        .max(PROJECT_NAME_MAX, `Use ${PROJECT_NAME_MAX} characters or fewer.`),
    ),
  icon: z.enum(PROJECT_ICONS, "Choose an icon."),
  color: z.enum(Object.keys(PROJECT_COLORS), "Choose a color."),
});

const updateSchema = createSchema.extend({ id: projectId });

const MONGO_DUPLICATE_KEY = 11000;

function saveError(error, name) {
  if (error?.code === MONGO_DUPLICATE_KEY) {
    return { error: `You already have a project called "${name}". Choose another name.` };
  }
  console.error("Saving a project failed:", error);
  return { error: "Couldn't save the project. Please try again." };
}

export async function createProject(input) {
  const user = await requireUser();
  const parsed = createSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { name, icon, color } = parsed.data;
  try {
    const collection = await getProjectsCollection();
    await collection.insertOne({ userId: user.id, name, icon, color, createdAt: new Date() });
  } catch (error) {
    return saveError(error, name);
  }

  refreshPages();
  return { ok: true };
}

export async function updateProject(input) {
  const user = await requireUser();
  const parsed = updateSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, name, icon, color } = parsed.data;
  try {
    const collection = await getProjectsCollection();
    const result = await collection.updateOne(
      { _id: new ObjectId(id), userId: user.id },
      { $set: { name, icon, color } },
    );
    if (result.matchedCount === 0) return { error: "This project no longer exists." };
  } catch (error) {
    return saveError(error, name);
  }

  refreshPages();
  return { ok: true };
}

export async function deleteProject(id) {
  const user = await requireUser();
  const parsed = projectId.safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const _id = new ObjectId(parsed.data);
  try {
    // A project in use can't be deleted, so no task loses its project
    const tasks = await getTasksCollection();
    const taskCount = await tasks.countDocuments({ userId: user.id, projectId: _id });
    if (taskCount > 0) {
      const [count, them] = taskCount === 1 ? ["1 task", "it"] : [`${taskCount} tasks`, "them"];
      return {
        error: `This project has ${count}, so it can't be deleted. Move ${them} to another project or delete ${them} first.`,
      };
    }

    const collection = await getProjectsCollection();
    // Deleting one that is already gone counts as done
    await collection.deleteOne({ _id, userId: user.id });
  } catch (error) {
    console.error("Deleting a project failed:", error);
    return { error: "Couldn't delete the project. Please try again." };
  }

  refreshPages();
  return { ok: true };
}
