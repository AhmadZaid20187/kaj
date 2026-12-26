"use client";

import { ProgressBar } from "@heroui/react";
import {
  CalendarClock, CalendarX, CircleCheck, Hourglass, ListPlus, TriangleAlert, Trophy,
} from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatNumber, markText } from "@/lib/i18n";
import { formatDone } from "@/lib/plans";

// One for each status from getProgress() in src/lib/plan-progress.js
const STATUSES = {
  achieved: { label: markText("Achieved"), icon: Trophy, textClass: "text-green-700" },
  notStarted: { label: markText("Not started"), icon: CalendarClock, textClass: "text-muted" },
  ended: { label: markText("Ended"), icon: CalendarX, textClass: "text-red-700" },
  noTasks: { label: markText("Add tasks to this plan"), icon: ListPlus, textClass: "text-muted" },
  behind: { label: markText("Behind"), icon: TriangleAlert, textClass: "text-amber-700" },
  inProgress: { label: markText("In progress"), icon: Hourglass, textClass: "text-muted" },
  onTrack: { label: markText("On track"), icon: CircleCheck, textClass: "text-green-700" },
};

// What is done and, while the plan runs, how much of its time has passed: each with its
// percent and a bar. Then the status in words.
export default function PlanProgress({ plan }) {
  const { language, t } = useLanguage();
  const { title, percent, planned, daysLeft, status } = plan;
  const { label, icon: Icon, textClass } = STATUSES[status];
  const percentText = `${formatNumber(percent, language)}%`;
  const plannedText = `${formatNumber(planned, language)}%`;

  return (
    <div className="text-sm">
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 wrap-anywhere">{formatDone(plan, language, t)}</p>
        <p className="text-base font-semibold tabular-nums">{percentText}</p>
      </div>
      <ProgressBar
        aria-label={t("Progress of {title}", { title })}
        value={percent}
        valueLabel={percentText}
        color={status === "achieved" ? "success" : "accent"}
        className="mt-2"
      >
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>

      {daysLeft !== null && (
        <>
          <div className="mt-3 flex items-baseline justify-between gap-3 text-muted">
            <p className="min-w-0">
              {daysLeft === 1
                ? t("Time passed, last day")
                : t("Time passed, {count} days left", { count: daysLeft })}
            </p>
            <p className="tabular-nums">{plannedText}</p>
          </div>
          <ProgressBar
            aria-label={t("Time passed of {title}", { title })}
            value={planned}
            valueLabel={plannedText}
            className="mt-1.5"
          >
            <ProgressBar.Track className="h-1">
              <ProgressBar.Fill className="bg-muted" />
            </ProgressBar.Track>
          </ProgressBar>
        </>
      )}

      <p className={`mt-3 flex items-center gap-1.5 font-medium ${textClass}`}>
        <Icon aria-hidden="true" className="size-4 shrink-0" />
        {t(label)}
      </p>
    </div>
  );
}
