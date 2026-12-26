// Daily task limits, times and days. No database code here, so both the browser and the
// server can use it.
import { isValidDate } from "@/lib/dates";
import { toBanglaDigits } from "@/lib/i18n";

export const DAILY_TITLE_MAX = 120;
export const DAILY_NOTE_MAX = 500;

// The day in the list ("2026-12-20") and the month in the calendar ("2026-12"), from
// the page address. A wrong or future day becomes today, and a wrong or future month
// becomes the month of the day.
export function readDailyAddress(params, today) {
  const day = isValidDate(params.day) && params.day <= today ? params.day : today;
  const isMonth = typeof params.month === "string" && isValidDate(`${params.month}-01`);
  const month = isMonth && params.month <= today.slice(0, 7) ? params.month : day.slice(0, 7);
  return { day, month };
}

// What the calendar shows for a day from getDailyMonth(): "all", "some" or "skipped",
// "open" for today when nothing is done yet, or "none" for a day without daily tasks
export function getDayStatus({ date, count, doneCount }, today) {
  if (count === 0) return "none";
  if (doneCount === count) return "all";
  if (doneCount > 0) return "some";
  return date === today ? "open" : "skipped";
}

// "00:00" to "23:59"
export function isValidTime(text) {
  return typeof text === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(text);
}

// The part of the day that Bangla puts before the time
function getBanglaDayPart(hour) {
  if (hour < 4 || hour >= 20) return "রাত";
  if (hour < 6) return "ভোর";
  if (hour < 12) return "সকাল";
  if (hour < 15) return "দুপুর";
  if (hour < 18) return "বিকাল";
  return "সন্ধ্যা";
}

// "19:05" -> "7:05 PM" or "সন্ধ্যা ৭:০৫"
export function formatTime(text, language) {
  const [hourText, minute] = text.split(":");
  const hour = Number(hourText);
  const time = `${hour % 12 || 12}:${minute}`;
  if (language === "bn") return `${getBanglaDayPart(hour)} ${toBanglaDigits(time)}`;
  return `${time} ${hour < 12 ? "AM" : "PM"}`;
}
