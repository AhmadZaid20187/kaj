import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { getDayStatus } from "@/lib/daily";
import { addMonths, formatDate, formatMonth, getWeekday } from "@/lib/dates";
import { formatNumber, markText } from "@/lib/i18n";
import { getLanguage, getT } from "@/lib/language";

const WEEKDAYS = [
  markText("Sun"),
  markText("Mon"),
  markText("Tue"),
  markText("Wed"),
  markText("Thu"),
  markText("Fri"),
  markText("Sat"),
];

// One for each status from getDayStatus() that has a color
const STATUSES = [
  { key: "all", label: markText("All done: {count}"), className: "bg-green-100 text-green-800" },
  { key: "some", label: markText("Some done: {count}"), className: "bg-amber-100 text-amber-900" },
  { key: "skipped", label: markText("Skipped: {count}"), className: "bg-red-100 text-red-800" },
];

const getClassName = (status) => STATUSES.find(({ key }) => key === status)?.className;

const getHref = (day, month) => `/dashboard/daily?day=${day}&month=${month}`;

// The previous and next buttons. At the first and the last month it stays a link, to
// the page itself, so the keyboard focus isn't lost.
function MonthLink({ href, label, isDisabled, children }) {
  return (
    <Link
      href={href}
      scroll={false}
      prefetch={false}
      aria-label={label}
      aria-disabled={isDisabled || undefined}
      className={`flex size-10 items-center justify-center rounded-full ${
        isDisabled ? "cursor-default text-muted opacity-40" : "hover:bg-default"
      }`}
    >
      {children}
    </Link>
  );
}

// The number of the day and its sign
function DayContent({ day, status, isToday, language }) {
  const { date, count, doneCount } = day;
  return (
    <>
      <span className={isToday ? "font-bold underline underline-offset-2" : ""}>
        {formatNumber(Number(date.slice(8)), language)}
      </span>
      {status === "all" && <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />}
      {status === "skipped" && <X aria-hidden="true" className="size-4" strokeWidth={2.5} />}
      {(status === "some" || status === "open") && (
        <span className="text-[11px] leading-4 font-medium">
          {formatNumber(doneCount, language)}/{formatNumber(count, language)}
        </span>
      )}
    </>
  );
}

// The days of one month, to see which ones were skipped and to open a past day.
// days and firstMonth come from getDailyMonth(). selectedDay is the day in the list.
export default async function DailyCalendar({ days, firstMonth, month, selectedDay, today }) {
  const language = await getLanguage();
  const t = await getT();

  const monthStart = days[0].date;
  const previousMonth = addMonths(monthStart, -1).slice(0, 7);
  const nextMonth = addMonths(monthStart, 1).slice(0, 7);
  const hasPrevious = firstMonth !== null && month > firstMonth;
  const hasNext = month < today.slice(0, 7);

  const shownDays = days.map((day) => ({ ...day, status: getDayStatus(day, today) }));

  return (
    <section aria-labelledby="calendar-month" className="rounded-2xl bg-surface p-3">
      <div className="flex items-center justify-between">
        <MonthLink
          href={getHref(selectedDay, hasPrevious ? previousMonth : month)}
          label={t("Previous month")}
          isDisabled={!hasPrevious}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </MonthLink>
        <h2 id="calendar-month" aria-live="polite" className="font-semibold">
          {formatMonth(month, language)}
        </h2>
        <MonthLink
          href={getHref(selectedDay, hasNext ? nextMonth : month)}
          label={t("Next month")}
          isDisabled={!hasNext}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </MonthLink>
      </div>

      {/* Hidden from screen readers: each day has its full date */}
      <div aria-hidden="true" className="mt-2 grid grid-cols-7 gap-1 text-center text-xs text-muted">
        {WEEKDAYS.map((name) => (
          <span key={name}>{t(name)}</span>
        ))}
      </div>

      <ol className="mt-2 grid grid-cols-7 gap-1 text-sm tabular-nums">
        {shownDays.map((day, index) => {
          const { date, count, doneCount, status } = day;
          const isSelected = date === selectedDay;
          const className = `flex h-12 flex-col items-center justify-center rounded-lg ${
            isSelected ? "ring-2 ring-accent" : ""
          }`;
          const content = (
            <DayContent day={day} status={status} isToday={date === today} language={language} />
          );
          return (
            <li
              key={date}
              // The first day goes under its weekday, and the others follow
              style={index === 0 ? { gridColumnStart: getWeekday(date) + 1 } : undefined}
            >
              {status === "none" ? (
                <span aria-current={isSelected ? "date" : undefined} className={`${className} text-muted`}>
                  {content}
                </span>
              ) : (
                <Link
                  href={getHref(date, month)}
                  prefetch={false}
                  aria-label={t("{date}: {done} of {count} done", {
                    date: formatDate(date, language),
                    done: doneCount,
                    count,
                  })}
                  aria-current={isSelected ? "date" : undefined}
                  className={`${className} ${getClassName(status) ?? "bg-default"} hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground`}
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <ul className="mt-4 flex flex-wrap gap-1.5 text-xs font-medium">
        {STATUSES.map(({ key, label, className }) => (
          <li key={key} className={`rounded-full px-2.5 py-1 ${className}`}>
            {t(label, { count: shownDays.filter(({ status }) => status === key).length })}
          </li>
        ))}
      </ul>
    </section>
  );
}
