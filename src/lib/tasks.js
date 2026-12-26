// Task choices and limits. No database code here, so both the browser and the
// server can use it.
import { markText } from "@/lib/i18n";

export const TASK_TITLE_MAX = 120;
export const TASK_NOTE_MAX = 1000;

// Saved as the key ("todo"). The text is what the user sees, after t().
export const TASK_STATUSES = {
  todo: markText("To do"),
  doing: markText("Doing"),
  done: markText("Done"),
};

// In this order when tasks have the same due date
export const TASK_PRIORITIES = {
  high: markText("High"),
  medium: markText("Medium"),
  low: markText("Low"),
};

// { todo: "To do" } -> [{ id: "todo", label: "To do" }], for SelectField
export function toOptions(choices, t) {
  return Object.entries(choices).map(([id, label]) => ({ id, label: t(label) }));
}
