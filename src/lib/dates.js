// Date helpers, used in the browser and on the server.
// Dates are "YYYY-MM-DD" text, so a timezone can't move them to another day.
// Relative imports with .js, because scripts/seed-demo.mjs runs this file with plain Node
import { toBanglaDigits } from "./i18n.js";

export const MIN_DATE = "1900-01-01";
export const MAX_DATE = "2100-12-31";

// A real day in the allowed range: "2026-02-30" is not
export function isValidDate(text) {
  if (typeof text !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  if (text < MIN_DATE || text > MAX_DATE) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

// The day from the page address (?day=2026-12-20). A wrong or future day becomes today.
export function readDay({ day }, today) {
  return isValidDate(day) && day <= today ? day : today;
}

// Our own list: the names a browser knows can differ from the ones on the server
const BANGLA_MONTHS = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর",
];

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC", // the text is read as UTC below, so it must be shown as UTC
});

// "2026-12-25" -> "25 Dec 2026" or "২৫ ডিসেম্বর ২০২৬"
export function formatDate(text, language) {
  if (language === "bn") {
    return `${formatShortDate(text, language)} ${toBanglaDigits(text.slice(0, 4))}`;
  }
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

const dhakaTime = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Dhaka",
});

// The time it is now in Bangladesh ("15:20")
export function getDhakaTime(now = new Date()) {
  return dhakaTime.format(now);
}

const shortDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// Without the year: "2026-12-25" -> "25 Dec" or "২৫ ডিসেম্বর"
export function formatShortDate(text, language) {
  if (language === "bn") {
    const [, month, day] = text.split("-").map(Number);
    return `${toBanglaDigits(day)} ${BANGLA_MONTHS[month - 1]}`;
  }
  return shortDateFormat.format(new Date(`${text}T00:00:00Z`));
}

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// "2026-12" -> "December 2026" or "ডিসেম্বর ২০২৬"
export function formatMonth(text, language) {
  if (language === "bn") {
    const [year, month] = text.split("-");
    return `${BANGLA_MONTHS[Number(month) - 1]} ${toBanglaDigits(year)}`;
  }
  return monthFormat.format(new Date(`${text}-01T00:00:00Z`));
}

// 0 for Sunday to 6 for Saturday
export function getWeekday(text) {
  return new Date(`${text}T00:00:00Z`).getUTCDay();
}

const DAY_MS = 24 * 60 * 60 * 1000;

const toDayNumber = (text) => Date.parse(`${text}T00:00:00Z`) / DAY_MS;

// ("2026-12-31", 1) -> "2027-01-01"
export function addDays(text, count) {
  return new Date((toDayNumber(text) + count) * DAY_MS).toISOString().slice(0, 10);
}

// ("2027-01-15", 1) -> "2027-02-15". A day that the new month doesn't have becomes
// its last day: ("2027-01-31", 1) -> "2027-02-28"
export function addMonths(text, count) {
  const [year, month, day] = text.split("-").map(Number);
  const lastDay = new Date(Date.UTC(year, month + count, 0)).getUTCDate();
  const date = new Date(Date.UTC(year, month - 1 + count, Math.min(day, lastDay)));
  return date.toISOString().slice(0, 10);
}

// Counts both days: 1 Jan to 31 Jan is 31. 0 or less when end is before start.
export function countDays(start, end) {
  return toDayNumber(end) - toDayNumber(start) + 1;
}
