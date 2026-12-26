"use client";

import { useEffect, useRef } from "react";
import DailyItem from "@/components/daily/DailyItem";
import DailyProgress from "@/components/daily/DailyProgress";
import useDailyTicks from "@/components/daily/useDailyTicks";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatShortDate } from "@/lib/dates";

const NO_TASKS = []; // the same list on every render

// The daily tasks on the Overview page. The props come from getDailyOverview().
export default function DailySummary({ yesterday, count, doneCount, missedDays }) {
  const { language, t } = useLanguage();
  const missedYesterday = missedDays.find(({ date }) => date === yesterday)?.tasks ?? NO_TASKS;
  const earlierDays = missedDays.filter(({ date }) => date !== yesterday);
  const [shownTasks, saveTick] = useDailyTicks(missedYesterday, yesterday);

  const boxRef = useRef(null);
  const listRef = useRef(null);
  const ticked = useRef(null); // { id, index } of the last tick

  function handleTick(id, isDone) {
    ticked.current = { id, index: missedYesterday.findIndex((task) => task.id === id) };
    saveTick(id, isDone);
  }

  // A saved task leaves the list, and the keyboard focus with it. Move the focus to
  // the next tick box, or to this part of the page when the list is empty.
  useEffect(() => {
    if (!ticked.current) return;
    const { id, index } = ticked.current;
    if (missedYesterday.some((task) => task.id === id)) return; // not saved
    ticked.current = null;
    if (document.activeElement !== document.body) return; // the user has moved on

    const boxes = listRef.current?.querySelectorAll("input") ?? [];
    const next = boxes[Math.min(index, boxes.length - 1)];
    if (next) next.focus();
    else boxRef.current?.focus({ preventScroll: true });
  }, [missedYesterday]);

  return (
    <div ref={boxRef} tabIndex={-1} role="group" aria-label={t("Daily tasks")} className="outline-none">
      <div className="rounded-2xl bg-surface p-4">
        <h3 className="font-medium">{t("Today")}</h3>
        <DailyProgress doneCount={doneCount} count={count} />
      </div>

      {shownTasks.length > 0 && (
        <>
          <h3 id="missed-yesterday" className="mt-5 font-medium">
            {t("Not done yesterday")}
          </h3>
          <ul ref={listRef} aria-labelledby="missed-yesterday" className="mt-2 rounded-2xl bg-surface p-2">
            {shownTasks.map((task) => (
              <DailyItem
                key={task.id}
                task={task}
                hasTimeColumn={shownTasks.some(({ time }) => time)}
                onTick={handleTick}
              />
            ))}
          </ul>
        </>
      )}

      {earlierDays.length > 0 && (
        <>
          <h3 id="missed-earlier" className="mt-5 font-medium">
            {t("Not done on earlier days")}
          </h3>
          <ul
            aria-labelledby="missed-earlier"
            className="mt-2 flex flex-col gap-2 rounded-2xl bg-surface p-4 text-sm"
          >
            {earlierDays.map(({ date, tasks }) => (
              <li key={date} className="flex gap-3">
                {/* The Bangla names of the months are longer */}
                <span
                  className={`shrink-0 font-medium ${language === "bn" ? "w-24" : "w-14"}`}
                >
                  {formatShortDate(date, language)}
                </span>
                <span className="min-w-0 wrap-anywhere text-muted">
                  {tasks.map(({ title }) => title).join(", ")}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
