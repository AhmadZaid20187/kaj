// Plan choices, limits and date rules. No database code here, so both the browser
// and the server can use it.
// Relative imports with .js, because scripts/seed-demo.mjs runs this file with plain Node
import { addDays, addMonths, formatDate } from "./dates.js";
import { formatNumber, markText } from "./i18n.js";

export const PLAN_TITLE_MAX = 80;
export const PLAN_NOTE_MAX = 500;
export const PLAN_UNIT_MAX = 20;
export const PLAN_TASKS_MAX = 50; // in the form of a new plan
export const PLAN_NUMBER_DIGITS = 9; // for the target and the amounts

// Saved as the key ("tasks"). It can't be changed after a plan is made.
export const PLAN_KINDS = {
  tasks: markText("Finished tasks"),
  number: markText("A number"),
};

// The last day of a plan that lasts this many months. 1 Jan + 1 month ends on
// 31 Jan, and 31 Jan + 1 month ends on the last day of February.
export function getPlanEnd(startDate, months) {
  const next = addMonths(startDate, months);
  const isSameDay = next.slice(8) === startDate.slice(8);
  return isSameDay ? addDays(next, -1) : next;
}

// A plan lasts one day ("Daily"), one month to one year, or a lifetime. A lifetime plan
// has null as its endDate.
export const isOneDay = ({ startDate, endDate }) => endDate === startDate;

// The message when the dates of a plan don't fit, or ""
export function getPlanDatesError({ startDate, endDate }, language, t) {
  if (endDate === null || endDate === startDate) return "";
  if (endDate < startDate) return t("The end date can't be before the start date.");

  const earliest = getPlanEnd(startDate, 1);
  if (endDate < earliest) {
    return t(
      "A plan must last one day or at least one month. Choose {date} or later as the end date.",
      { date: formatDate(earliest, language) },
    );
  }
  const latest = getPlanEnd(startDate, 12);
  if (endDate > latest) {
    return t(
      "A plan can't be longer than one year. Choose {date} or earlier as the end date.",
      { date: formatDate(latest, language) },
    );
  }
  return "";
}

// "1 Jan 2027 to 31 Jan 2027", "1 Jan 2027" or "Lifetime, from 1 Jan 2027"
export function formatPlanDates(plan, language, t) {
  const start = formatDate(plan.startDate, language);
  if (plan.endDate === null) return t("Lifetime, from {date}", { date: start });
  if (isOneDay(plan)) return start;
  return t("{start} to {end}", { start, end: formatDate(plan.endDate, language) });
}

// (3, "books") -> "3 books". The unit is the user's own word.
export function formatAmount(amount, unit, language) {
  return `${formatNumber(amount, language)} ${unit}`;
}

// "7 of 12 books" or "2 of 5 tasks done"
export function formatDone({ kind, done, target, unit }, language, t) {
  const values = {
    done: formatNumber(done, language),
    target: formatNumber(target, language),
  };
  if (kind === "number") return t("{done} of {target} {unit}", { ...values, unit });
  if (target === 1) return t("{done} of 1 task done", values);
  return t("{done} of {target} tasks done", values);
}
