// Date helpers, used in the browser and on the server.
// Dates are "YYYY-MM-DD" text, so a timezone can't move them to another day.

export const MIN_DATE = "1900-01-01";
export const MAX_DATE = "2100-12-31";

// A real day in the allowed range: "2026-02-30" is not
export function isValidDate(text) {
  if (typeof text !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  if (text < MIN_DATE || text > MAX_DATE) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC", // the text is read as UTC below, so it must be shown as UTC
});

// "2026-12-25" -> "25 Dec 2026"
export function formatDate(text) {
  return dateFormat.format(new Date(`${text}T00:00:00Z`));
}

const dhakaDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Dhaka",
});

// The date it is now in Bangladesh ("2026-12-25"), whatever timezone the server is in
export function getDhakaToday(now = new Date()) {
  const parts = dhakaDate.formatToParts(now);
  const get = (type) => parts.find((part) => part.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
