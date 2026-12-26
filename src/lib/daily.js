// Daily task limits and times. No database code here, so both the browser and the
// server can use it.
import { toBanglaDigits } from "@/lib/i18n";

export const DAILY_TITLE_MAX = 120;
export const DAILY_NOTE_MAX = 500;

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
