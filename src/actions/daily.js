"use server";

import { ObjectId } from "mongodb";
import { z } from "zod";
import { DAILY_NOTE_MAX, DAILY_TITLE_MAX, isValidTime } from "@/lib/daily";
import { getDailyLogsCollection, getDailyTasksCollection } from "@/lib/daily-db";
import { addDays, getDhakaToday } from "@/lib/dates";
import { client } from "@/lib/db";
import { getDemoError, isDemoUser } from "@/lib/demo";
import { getT } from "@/lib/language";
import { refreshPages } from "@/lib/refresh-pages";
import { requireUser } from "@/lib/session";
import { dateSchema, idSchema, lineSchema, noteSchema } from "@/lib/validation";

// Zod drops unknown fields, so a userId or startDate sent by the browser is never
// used. Each action returns { ok: true } or { error: "message for the user" }.

// The rules are functions, because their messages are in the user's language.

const getIdSchema = (t) => idSchema(t("This daily task is not valid."));

function getCreateSchema(t) {
  const timeMessage = t("Choose a valid time.");
  return z.object({
    title: lineSchema(
      DAILY_TITLE_MAX,
      t("Enter a title."),
      t("Use {max} characters or fewer in the title.", { max: DAILY_TITLE_MAX }),
    ),
    time: z.string(timeMessage).refine(isValidTime, timeMessage).nullable(),
    note: noteSchema(DAILY_NOTE_MAX, t),
  });
}

const getUpdateSchema = (t) => getCreateSchema(t).extend({ id: getIdSchema(t) });

const getSetDoneSchema = (t) =>
  z.object({
    id: getIdSchema(t),
    date: dateSchema(t("This day is not valid.")),
    isDone: z.boolean(t("Choose done or not done.")),
  });

const getSaveError = (t) => ({ error: t("Couldn't save the daily task. Please try again.") });
const getNotFoundError = (t) => ({ error: t("This daily task no longer exists.") });

const DUPLICATE_KEY = 11000; // MongoDB's error code for a unique index

export async function createDailyTask(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getCreateSchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { title, time, note } = parsed.data;
  try {
    const tasks = await getDailyTasksCollection();
    await tasks.insertOne({
      userId: user.id,
      title,
      note,
      time,
      startDate: getDhakaToday(),
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Creating a daily task failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

export async function updateDailyTask(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getUpdateSchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { id, title, time, note } = parsed.data;
  try {
    const tasks = await getDailyTasksCollection();
    const result = await tasks.updateOne(
      { _id: new ObjectId(id), userId: user.id },
      { $set: { title, note, time } },
    );
    if (result.matchedCount === 0) return getNotFoundError(t);
  } catch (error) {
    console.error("Updating a daily task failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

// For the tick box. date is the day on the page, and isDone is what the user wants
// (not "switch it"), so sending the same thing twice is safe.
export async function setDailyTaskDone(input) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getSetDoneSchema(t).safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  // Yesterday too, for a page that was left open past midnight
  const { id, date, isDone } = parsed.data;
  const today = getDhakaToday();
  if (date !== today && date !== addDays(today, -1)) {
    return { error: t("This page shows an old day. Reload it, then try again.") };
  }

  const _id = new ObjectId(id);
  try {
    const tasks = await getDailyTasksCollection();
    const task = await tasks.findOne({ _id, userId: user.id, startDate: { $lte: date } });
    if (!task) return getNotFoundError(t);

    const logs = await getDailyLogsCollection();
    const log = { userId: user.id, date, dailyTaskId: _id };
    if (isDone) {
      await logs
        .updateOne(log, { $setOnInsert: { createdAt: new Date() } }, { upsert: true })
        .catch((error) => {
          // Another tab ticked it at the same moment, so it is already done
          if (error.code !== DUPLICATE_KEY) throw error;
        });
    } else {
      await logs.deleteOne(log);
    }
  } catch (error) {
    console.error("Ticking a daily task failed:", error);
    return getSaveError(t);
  }

  refreshPages();
  return { ok: true };
}

// Deletes the task and the days it was done
export async function deleteDailyTask(id) {
  const user = await requireUser();
  const t = await getT();
  if (isDemoUser(user)) return getDemoError(t);
  const parsed = getIdSchema(t).safeParse(id);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const _id = new ObjectId(parsed.data);
  try {
    const [tasks, logs] = await Promise.all([getDailyTasksCollection(), getDailyLogsCollection()]);
    // One transaction: all of it happens, or none of it
    await client.withSession((session) =>
      session.withTransaction(async () => {
        await logs.deleteMany({ userId: user.id, dailyTaskId: _id }, { session });
        // Deleting one that is already gone counts as done
        await tasks.deleteOne({ _id, userId: user.id }, { session });
      }),
    );
  } catch (error) {
    console.error("Deleting a daily task failed:", error);
    return { error: t("Couldn't delete the daily task. Please try again.") };
  }

  refreshPages();
  return { ok: true };
}
