// The filters of the Tasks page. They are kept in the page address, like
// ?q=report&status=doing&due=week. No database code here, so both the browser
// and the server can use it.
import { markText } from "@/lib/i18n";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/tasks";

export const SEARCH_MAX = 100;
export const NO_FILTERS = { q: "", status: "", priority: "", project: "", due: "" };
export const NO_PROJECT = "none";
export const DUE_CHOICES = {
  late: markText("Late"),
  today: markText("Today"),
  week: markText("Next 7 days"),
  none: markText("No due date"),
};

// The Done list shows this many tasks, and "Show more" adds the same number again
export const DONE_STEP = 20;
export const DONE_MAX = 1000;

const first = (value) => (Array.isArray(value) ? value[0] : value) ?? "";

const pick = (choices, value) => (Object.hasOwn(choices, value) ? value : "");

// Reads filters from the page's searchParams. Anything invalid is ignored, because
// people can type whatever they like in the address.
export function parseFilters(params, projects) {
  const project = first(params.project);
  const isProject = project === NO_PROJECT || projects.some(({ id }) => id === project);

  return {
    // MongoDB can't search for the \0 character, and no task has it
    q: first(params.q).replaceAll("\0", "").normalize("NFC").trim().slice(0, SEARCH_MAX),
    status: pick(TASK_STATUSES, first(params.status)),
    priority: pick(TASK_PRIORITIES, first(params.priority)),
    project: isProject ? project : "",
    due: pick(DUE_CHOICES, first(params.due)),
  };
}

// How many done tasks to show: ?done=40
export function parseDoneLimit(params) {
  const done = first(params.done);
  if (!/^\d+$/.test(done)) return DONE_STEP;
  return Math.min(Math.max(Number(done), DONE_STEP), DONE_MAX);
}

// { status: "doing", ... } -> "status=doing". The first 20 done tasks are left out,
// so changing a filter always goes back to 20.
export function toQueryString(filters, doneLimit = DONE_STEP) {
  const params = new URLSearchParams();
  for (const key of Object.keys(NO_FILTERS)) {
    if (filters[key]) params.set(key, filters[key]);
  }
  if (doneLimit > DONE_STEP) params.set("done", String(doneLimit));
  return params.toString();
}
