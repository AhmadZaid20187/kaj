// Plan choices, limits and date rules. No database code here, so both the browser
// and the server can use it.
import { addDays, addMonths, formatDate } from "@/lib/dates";

export const PLAN_TITLE_MAX = 80;
export const PLAN_NOTE_MAX = 500;
export const PLAN_UNIT_MAX = 20;
export const PLAN_NUMBER_DIGITS = 9; // for the target and the amounts

// Saved as the key ("tasks"). It can't be changed after a plan is made.
export const PLAN_KINDS = { tasks: "Finished tasks", number: "A number" };

// The last day of a plan that lasts this many months. 1 Jan + 1 month ends on
// 31 Jan, and 31 Jan + 1 month ends on the last day of February.
export function getPlanEnd(startDate, months) {
  const next = addMonths(startDate, months);
  const isSameDay = next.slice(8) === startDate.slice(8);
  return isSameDay ? addDays(next, -1) : next;
}

// The message when a plan is too short or too long, or ""
export function getPlanDatesError(startDate, endDate) {
  if (endDate < startDate) return "The end date must be after the start date.";

  const earliest = getPlanEnd(startDate, 1);
  if (endDate < earliest) {
    return `A plan must last at least one month. Choose ${formatDate(earliest)} or later as the end date.`;
  }
  const latest = getPlanEnd(startDate, 12);
  if (endDate > latest) {
    return `A plan can't be longer than one year. Choose ${formatDate(latest)} or earlier as the end date.`;
  }
  return "";
}

const numberFormat = new Intl.NumberFormat("en-IN"); // 1,25,000

// (3, "books") -> "3 books"
export function formatAmount(amount, unit) {
  return `${numberFormat.format(amount)} ${unit}`;
}

// "7 of 12 books" or "2 of 5 tasks"
export function formatDone({ kind, done, target, unit }) {
  const word = kind === "number" ? unit : target === 1 ? "task" : "tasks";
  return `${numberFormat.format(done)} of ${formatAmount(target, word)}`;
}
