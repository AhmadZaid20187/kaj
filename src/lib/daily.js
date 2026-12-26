// Daily task limits and times. No database code here, so both the browser and the
// server can use it.

export const DAILY_TITLE_MAX = 120;
export const DAILY_NOTE_MAX = 500;

// "00:00" to "23:59"
export function isValidTime(text) {
  return typeof text === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(text);
}

// "19:05" -> "7:05 PM"
export function formatTime(text) {
  const [hour, minute] = text.split(":");
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? "AM" : "PM"}`;
}
