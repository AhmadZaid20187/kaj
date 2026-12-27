"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDhakaToday } from "@/lib/dates";
import { getDemoError, isDemoUser } from "@/lib/demo";
import { getT } from "@/lib/language";
import { isOwnProject } from "@/lib/projects-db";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { DAY_MINUTES, TIME_KINDS, TIME_TITLE_MAX, formatMinutes } from "@/lib/time";
import { getTimeEntriesCollection } from "@/lib/time-db";
import { dateSchema, idSchema, lineSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId sent by the browser is never used.
// Each action returns { ok: true } or { error: "message for the user" }.

// The rules are functions, because their messages are in the user's language.

const getIdSchema = (t) => idSchema(t("This time entry is not valid."));

const getEntrySchema = (t) =>
  z
    .object({
      title: lineSchema(
        TIME_TITLE_MAX,
        t("Enter what you did."),
        t("Use {max} characters or fewer for what you did.", { max: TIME_TITLE_MAX }),
      ),
      minutes: z
        .int(t("Enter the time in whole hours and minutes."))
        .min(1, t("Enter a time of at least 1 minute."))
        .max(DAY_MINUTES, t("Enter 24 hours or less.")),
      kind: z.enum(Object.keys(TIME_KINDS), t("Choose a type of time.")),
      projectId: idSchema(t("Choose a project.")).nullable(),
    })
    .refine(({ kind, projectId }) => kind === "useful" || projectId === null, {
      error: t("Only useful time can have a project."),
    });

const getSaveError = (t) => ({ error: t("Couldn't save the time. Please try again.") });
const getProjectError = (t) => ({ error: t("Choose one of your projects.") });
const getNotFoundError = (t) => ({ error: t("This time entry no longer exists.") });

// How many minutes of the day are free. exceptId is an entry that is being changed.
async function getFreeMinutes(collection, userId, date, exceptId = null) {
  const [row] = await collection
    .aggregate([
      { $match: { userId, date, _id: { $ne: exceptId } } },
      { $group: { _id: null, minutes: { $sum: "$minutes" } } },
    ])
    .toArray();
  return Math.max(0, DAY_MINUTES - (row?.minutes ?? 0));
}

export async function createTimeEntry(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const day = dateSchema(t("This day is not valid.")).safeParse(input?.date);
  if (!day.success) return { error: day.error.issues[0].message };
  const parsed = getEntrySchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const date = day.data;
  if (date > getDhakaToday()) return { error: t("The date can't be in the future.") };

  const { title, minutes, kind } = parsed.data;
  const projectId = parsed.data.projectId && new ObjectId(parsed.data.projectId);
  try {
    if (!(await isOwnProject(user.id, projectId))) return getProjectError(t);

    const collection = await getTimeEntriesCollection();
    const free = await getFreeMinutes(collection, user.id, date);
    if (free === 0) return { error: t("This day already has 24 hours.") };
    if (minutes > free) {
      return {
        error: t("A day has 24 hours. You can still add {time}.", { time: formatMinutes(free, t) }),
      };
    }

    await collection.insertOne({
      userId: user.id,
      date,
      title,
      minutes,
      kind,
      projectId,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Creating a time entry failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

// The day of an entry can't be changed, so a date sent by the browser is ignored
export async function updateTimeEntry(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const id = getIdSchema(t).safeParse(input?.id);
  if (!id.success) return { error: id.error.issues[0].message };
  const parsed = getEntrySchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const _id = new ObjectId(id.data);
  const { title, minutes, kind } = parsed.data;
  const projectId = parsed.data.projectId && new ObjectId(parsed.data.projectId);
  try {
    const collection = await getTimeEntriesCollection();
    const entry = await collection.findOne({ _id, userId: user.id });
    if (!entry) return getNotFoundError(t);
    if (!(await isOwnProject(user.id, projectId))) return getProjectError(t);

    const free = await getFreeMinutes(collection, user.id, entry.date, _id);
    if (minutes > free) {
      return {
        error: t("A day has 24 hours. This can be {time} at most.", {
          time: formatMinutes(free, t),
        }),
      };
    }

    const result = await collection.updateOne(
      { _id, userId: user.id },
      { $set: { title, minutes, kind, projectId } },
    );
    if (result.matchedCount === 0) return getNotFoundError(t);
  } catch (error) {
    console.error("Updating a time entry failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

export async function deleteTimeEntry(id) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getIdSchema(t).safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const collection = await getTimeEntriesCollection();
    // Deleting one that is already gone counts as done
    await collection.deleteOne({ _id: new ObjectId(parsed.data), userId: user.id });
  } catch (error) {
    console.error("Deleting a time entry failed:", error);
    return { error: t("Couldn't delete the time entry. Please try again.") };
  }

  refreshPages();
  return { ok: true };
}
