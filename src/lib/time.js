// Limits, kinds and texts of the time entries. No database code here, so both the browser
// and the server can use it.
import { markText } from "@/lib/i18n";

export const TIME_TITLE_MAX = 80;
export const DAY_MINUTES = 24 * 60; // for one entry, and for all entries of one day

// Saved as the key ("useful"). The text is what the user sees, after t().
export const TIME_KINDS = {
  useful: markText("Useful"),
  rest: markText("Rest"),
  wasted: markText("Wasted"),
};

// 150 -> "2 h 30 min" or "২ ঘণ্টা ৩০ মিনিট"
export function formatMinutes(minutes, t) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const parts = [];
  if (hours > 0) parts.push(t("{hours} h", { hours }));
  if (rest > 0 || hours === 0) parts.push(t("{minutes} min", { minutes: rest }));
  return parts.join(" ");
}
