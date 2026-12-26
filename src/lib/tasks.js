// Task choices and limits. No database code here, so both the browser and the
// server can use it.

export const TASK_TITLE_MAX = 120;
export const TASK_NOTE_MAX = 1000;

// Saved as the key ("todo"). The text is what the user sees.
export const TASK_STATUSES = { todo: "To do", doing: "Doing", done: "Done" };

// In this order when tasks have the same due date
export const TASK_PRIORITIES = { high: "High", medium: "Medium", low: "Low" };
