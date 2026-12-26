import "server-only";
import { addDays, getDhakaToday } from "@/lib/dates";
import { requireUser } from "@/lib/session";
import { getTasksCollection } from "@/lib/tasks-db";
import { getPlans } from "@/queries/plans";
import { getProjects } from "@/queries/projects";
import { compareOpenTasks, toPlainTask } from "@/queries/tasks";

const CHART_DAYS = 14; // the last 7 days, and the 7 before them to compare with
const DUE_TASKS_SHOWN = 5;
const PLANS_SHOWN = 4;

const isOpen = { $in: ["todo", "doing"] };
const sumCounts = (days) => days.reduce((sum, { count }) => sum + count, 0);

// Everything the overview page shows. Every query starts with userId, so nobody
// else's tasks are counted.
export async function getOverview() {
  const { id: userId } = await requireUser();
  const today = getDhakaToday();
  const firstDay = addDays(today, 1 - CHART_DAYS);
  const collection = await getTasksCollection();

  const [dueRows, openCount, doneRows, anyTask, projects, plans] = await Promise.all([
    collection
      .find({ userId, status: isOpen, dueDate: { $lte: today } }) // no due date doesn't match
      .sort({ createdAt: 1, _id: 1 })
      .toArray(),
    collection.countDocuments({ userId, status: isOpen }),
    collection
      .aggregate([
        { $match: { userId, status: "done", completedDate: { $gte: firstDay, $lte: today } } },
        { $group: { _id: "$completedDate", count: { $sum: 1 } } },
      ])
      .toArray(),
    collection.findOne({ userId }, { projection: { _id: 1 } }),
    getProjects(),
    getPlans(),
  ]);

  // The earliest due date comes first, so late tasks are before today's
  const dueTasks = dueRows.sort(compareOpenTasks).map(toPlainTask);
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const planById = new Map(plans.map((plan) => [plan.id, plan]));

  // Days without finished tasks aren't in the result, so they become 0 here
  const countByDate = new Map(doneRows.map(({ _id, count }) => [_id, count]));
  const days = Array.from({ length: CHART_DAYS }, (_, index) => {
    const date = addDays(firstDay, index);
    return { date, count: countByDate.get(date) ?? 0 };
  });

  return {
    today,
    hasTasks: anyTask !== null,
    hasPlans: plans.length > 0,
    lateCount: dueTasks.filter(({ dueDate }) => dueDate < today).length,
    todayCount: dueTasks.filter(({ dueDate }) => dueDate === today).length,
    openCount,
    doneCount: sumCounts(days.slice(-7)),
    doneCountBefore: sumCounts(days.slice(0, -7)),
    dueTasks: dueTasks.slice(0, DUE_TASKS_SHOWN).map((task) => ({
      ...task,
      project: projectById.get(task.projectId),
      plan: planById.get(task.planId),
    })),
    days,
    // getPlans() already has the one that ends first at the top
    activePlans: plans
      .filter(({ startDate, endDate }) => startDate <= today && today <= endDate)
      .slice(0, PLANS_SHOWN),
  };
}
