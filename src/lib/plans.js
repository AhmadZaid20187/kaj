// Plan choices, limits and date rules. No database code here, so both the browser
// and the server can use it.
import { addDays, addMonths, formatDate } from "@/lib/dates";
import { formatNumber, markText } from "@/lib/i18n";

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

// The message when a plan is too short or too long, or ""
export function getPlanDatesError({ startDate, endDate }, language, t) {
  if (endDate < startDate) return t("The end date must be after the start date.");

  const earliest = getPlanEnd(startDate, 1);
  if (endDate < earliest) {
    return t(
      "A plan must last at least one month. Choose {date} or later as the end date.",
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
