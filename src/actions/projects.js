"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDemoError, isDemoUser } from "@/lib/demo";
import { getT } from "@/lib/language";
import { PROJECT_COLORS, PROJECT_ICONS, PROJECT_NAME_MAX } from "@/lib/projects";
import { getProjectsCollection } from "@/lib/projects-db";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { getTasksCollection } from "@/lib/tasks-db";
import { getTimeEntriesCollection } from "@/lib/time-db";
import { idSchema, lineSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId sent by the browser is never used.
// Each action returns { ok: true } or { error: "message for the user" }.

// The rules are functions, because their messages are in the user's language.

const getIdSchema = (t) => idSchema(t("This project is not valid."));

const getCreateSchema = (t) =>
  z.object({
    name: lineSchema(
      PROJECT_NAME_MAX,
      t("Enter a name."),
      t("Use {max} characters or fewer.", { max: PROJECT_NAME_MAX }),
    ),
    icon: z.enum(PROJECT_ICONS, t("Choose an icon.")),
    color: z.enum(Object.keys(PROJECT_COLORS), t("Choose a color.")),
  });

const getUpdateSchema = (t) => getCreateSchema(t).extend({ id: getIdSchema(t) });

const MONGO_DUPLICATE_KEY = 11000;

function getSaveError(error, name, t) {
  if (error?.code === MONGO_DUPLICATE_KEY) {
    return {
      error: t('You already have a project called "{name}". Choose another name.', { name }),
    };
  }
  console.error("Saving a project failed:", error);
  return { error: t("Couldn't save the project. Please try again.") };
}

export async function createProject(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getCreateSchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { name, icon, color } = parsed.data;
  try {
    const collection = await getProjectsCollection();
    await collection.insertOne({ userId: user.id, name, icon, color, createdAt: new Date() });
  } catch (error) {
    return getSaveError(error, name, t);
  }

  refreshPages();
  return { ok: true };
}

export async function updateProject(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getUpdateSchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, name, icon, color } = parsed.data;
  try {
    const collection = await getProjectsCollection();
    const result = await collection.updateOne(
      { _id: new ObjectId(id), userId: user.id },
      { $set: { name, icon, color } },
    );
    if (result.matchedCount === 0) return { error: t("This project no longer exists.") };
  } catch (error) {
    return getSaveError(error, name, t);
  }

  refreshPages();
  return { ok: true };
}

export async function deleteProject(id) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getIdSchema(t).safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const _id = new ObjectId(parsed.data);
  try {
    // A project in use can't be deleted, so no task loses its project
    const tasks = await getTasksCollection();
    const taskCount = await tasks.countDocuments({ userId: user.id, projectId: _id });
    if (taskCount > 0) {
      return {
        error:
          taskCount === 1
            ? t(
                "This project has 1 task, so it can't be deleted. Move it to another project or delete it first.",
              )
            : t(
                "This project has {count} tasks, so it can't be deleted. Move them to another project or delete them first.",
                { count: taskCount },
              ),
      };
    }

    // The same for time, so old reports stay right
    const timeEntries = await getTimeEntriesCollection();
    const timeCount = await timeEntries.countDocuments({ userId: user.id, projectId: _id });
    if (timeCount > 0) {
      return {
        error:
          timeCount === 1
            ? t(
                "This project has 1 time entry, so it can't be deleted. Change or delete it in the report first.",
              )
            : t(
                "This project has {count} time entries, so it can't be deleted. Change or delete them in the report first.",
                { count: timeCount },
              ),
      };
    }

    const collection = await getProjectsCollection();
    // Deleting one that is already gone counts as done
    await collection.deleteOne({ _id, userId: user.id });
  } catch (error) {
    console.error("Deleting a project failed:", error);
    return { error: t("Couldn't delete the project. Please try again.") };
  }

  refreshPages();
  return { ok: true };
}
