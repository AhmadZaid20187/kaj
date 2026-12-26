import "server-only";
import { cache } from "react";
import { ObjectId } from "mongodb";
import { getDhakaToday } from "@/lib/dates";
import { getChartPoints, getProgress } from "@/lib/plan-progress";
import { getPlanEntriesCollection, getPlansCollection } from "@/lib/plans-db";
import { requireUser } from "@/lib/session";
import { getTasksCollection } from "@/lib/tasks-db";
import { idSchema } from "@/lib/validation";

// Plain values only, so they can be passed to client components. done and target
// come from the plan's tasks or entries.
function toPlainPlan(plan, done, target, today) {
  const { _id, title, note, kind, unit, startDate, endDate } = plan;
  const plain = { id: _id.toString(), title, note, kind, unit, startDate, endDate, done, target };
  return { ...plain, ...getProgress(plain, today) };
}

// The first to end comes first. Lifetime plans have no end date, so they come last.
function sortByEnd(plans) {
  const hasEnd = ({ endDate }) => endDate !== null;
  return [...plans.filter(hasEnd), ...plans.filter((plan) => !hasEnd(plan))];
}

// All of the signed-in user's plans with their progress. The first to end comes
// first, then the lifetime ones, and plans that are over come last.
export async function getPlans() {
  const { id: userId } = await requireUser();
  const today = getDhakaToday();
  const [plans, tasks, entries] = await Promise.all([
    getPlansCollection(),
    getTasksCollection(),
    getPlanEntriesCollection(),
  ]);

  const [userPlans, taskCounts, entrySums] = await Promise.all([
    plans.find({ userId }).sort({ endDate: 1, _id: 1 }).toArray(),
    tasks
      .aggregate([
        { $match: { userId, planId: { $ne: null } } },
        {
          $group: {
            _id: "$planId",
            all: { $sum: 1 },
            done: { $sum: { $cond: [{ $eq: ["$status", "done"] }, 1, 0] } },
          },
        },
      ])
      .toArray(),
    entries
      .aggregate([
        { $match: { userId } },
        { $group: { _id: "$planId", done: { $sum: "$amount" } } },
      ])
      .toArray(),
  ]);

  const countsById = new Map(taskCounts.map((row) => [row._id.toString(), row]));
  const sumsById = new Map(entrySums.map((row) => [row._id.toString(), row.done]));

  const result = userPlans.map((plan) => {
    const id = plan._id.toString();
    if (plan.kind === "number") {
      return toPlainPlan(plan, sumsById.get(id) ?? 0, plan.target, today);
    }
    const { done, all } = countsById.get(id) ?? { done: 0, all: 0 };
    return toPlainPlan(plan, done, all, today);
  });

  const isOver = ({ endDate }) => endDate !== null && endDate < today;
  return [...sortByEnd(result.filter((plan) => !isOver(plan))), ...result.filter(isOver)];
}

// The plans that a task can be linked to, for the task form: [{ id, title }]
export async function getTaskPlans() {
  const { id: userId } = await requireUser();
  const collection = await getPlansCollection();
  const plans = await collection.find({ userId, kind: "tasks" }).sort({ endDate: 1, _id: 1 }).toArray();
  return sortByEnd(plans).map(({ _id, title }) => ({ id: _id.toString(), title }));
}

// One plan with its progress, chart points and entries, or null when this user has
// no such plan. cache() means the page and its tab title share one lookup.
export const getPlan = cache(async (id) => {
  const { id: userId } = await requireUser();
  if (!idSchema().safeParse(id).success) return null;

  const planId = new ObjectId(id);
  const plans = await getPlansCollection();
  const plan = await plans.findOne({ _id: planId, userId });
  if (!plan) return null;

  const today = getDhakaToday();
  if (plan.kind === "number") {
    const collection = await getPlanEntriesCollection();
    const rows = await collection
      .find({ userId, planId })
      .sort({ date: -1, createdAt: -1, _id: -1 })
      .toArray();
    const entries = rows.map(({ _id, amount, date }) => ({ id: _id.toString(), amount, date }));
    const done = entries.reduce((sum, { amount }) => sum + amount, 0);
    const plain = toPlainPlan(plan, done, plan.target, today);
    return { ...plain, entries, points: getChartPoints(plain, entries, today) };
  }

  const collection = await getTasksCollection();
  const tasks = await collection
    .find({ userId, planId }, { projection: { status: 1, completedDate: 1 } })
    .toArray();
  const doneItems = tasks
    .filter(({ status }) => status === "done")
    .map(({ completedDate }) => ({ date: completedDate, amount: 1 }));
  const plain = toPlainPlan(plan, doneItems.length, tasks.length, today);
  return { ...plain, entries: [], points: getChartPoints(plain, doneItems, today) };
});
