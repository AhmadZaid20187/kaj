// Works out how far a plan is. Progress is never saved: it always comes from the
// plan's tasks or entries. Here, target is the number of tasks for a tasks plan.
import { addDays, addMonths, countDays } from "@/lib/dates";
import { isOneDay } from "@/lib/plans";

const BEHIND_POINTS = 10;
const WEEKLY_MAX_DAYS = 92; // longer plans get a chart point every month

// Rounded down, so 100 means the goal is really reached. More than the target is
// 100 too.
export function getPercent(done, target) {
  if (target === 0) return 0;
  return Math.min(100, Math.floor((done * 100) / target));
}

// How far the plan should be at the end of this day, if every day did the same. A plan
// for one day or a lifetime has nothing to compare with, so it gets null.
function getPlannedPercent(plan, date) {
  const { startDate, endDate } = plan;
  if (endDate === null || isOneDay(plan)) return null;
  const allDays = countDays(startDate, endDate);
  const daysPassed = Math.max(0, Math.min(allDays, countDays(startDate, date)));
  return Math.floor((daysPassed * 100) / allDays);
}

function getStatus({ startDate, endDate, target }, percent, planned, today) {
  if (percent === 100) return "achieved";
  if (today < startDate) return "notStarted";
  if (endDate !== null && today > endDate) return "ended";
  if (target === 0) return "noTasks";
  if (planned === null) return "inProgress";
  if (percent < planned - BEHIND_POINTS) return "behind";
  return "onTrack";
}

// plan needs startDate, endDate, done and target. daysLeft counts today, so it is 1 on
// the last day. It is null before the plan starts, after it ends, and without planned.
export function getProgress(plan, today) {
  const percent = getPercent(plan.done, plan.target);
  const planned = getPlannedPercent(plan, today);
  const hasDaysLeft = planned !== null && plan.startDate <= today && today <= plan.endDate;
  return {
    percent,
    planned,
    daysLeft: hasDaysLeft ? countDays(today, plan.endDate) : null,
    status: getStatus(plan, percent, planned, today),
  };
}

// The points of the progress chart: [{ date, planned, achieved }]. achieved is null
// after today. items is what was done: [{ date, amount }]. A lifetime plan ends today
// here, and planned is null. There are no points when there is nothing to draw.
export function getChartPoints(plan, items, today) {
  const { startDate, target } = plan;
  const endDate = plan.endDate ?? today;
  if (isOneDay(plan) || endDate < startDate) return [];

  const isWeekly = countDays(startDate, endDate) <= WEEKLY_MAX_DAYS;
  const getStep = (index) =>
    isWeekly ? addDays(startDate, index * 7) : addMonths(startDate, index);

  // The day before the plan starts is the 0% point of the planned line
  const dates = new Set([addDays(startDate, -1), endDate]);
  for (let index = 0; getStep(index) < endDate; index++) dates.add(getStep(index));
  if (today >= startDate && today <= endDate) dates.add(today);

  function getAchieved(date) {
    if (today < startDate || date > today) return null;
    const done = items.reduce((sum, item) => (item.date <= date ? sum + item.amount : sum), 0);
    return getPercent(done, target);
  }

  return [...dates].sort().map((date) => ({
    date,
    planned: getPlannedPercent(plan, date),
    achieved: getAchieved(date),
  }));
}
