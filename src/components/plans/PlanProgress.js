"use client";

import { ProgressBar } from "@heroui/react";
import { CalendarClock, CalendarX, CircleCheck, ListPlus, TriangleAlert, Trophy } from "lucide-react";
import { formatDone } from "@/lib/plans";

// One for each status from getProgress() in src/lib/plan-progress.js
const STATUSES = {
  achieved: { label: "Achieved", icon: Trophy, textClass: "text-green-700" },
  notStarted: { label: "Not started", icon: CalendarClock, textClass: "text-muted" },
  ended: { label: "Ended", icon: CalendarX, textClass: "text-red-700" },
  noTasks: { label: "Add tasks to this plan", icon: ListPlus, textClass: "text-muted" },
  behind: { label: "Behind", icon: TriangleAlert, textClass: "text-amber-700" },
  onTrack: { label: "On track", icon: CircleCheck, textClass: "text-green-700" },
};

// "7 of 12 books", the percent, the bar and the status in words
export default function PlanProgress({ plan }) {
  const { title, percent, planned, status } = plan;
  const { label, icon: Icon, textClass } = STATUSES[status];

  return (
    <div className="text-sm">
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 wrap-anywhere">{formatDone(plan)}</p>
        <p className="text-base font-semibold tabular-nums">{percent}%</p>
      </div>
      <ProgressBar
        aria-label={`Progress of ${title}`}
        value={percent}
        valueLabel={`${percent}%`}
        color={status === "achieved" ? "success" : "accent"}
        className="mt-2"
      >
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className={`flex items-center gap-1.5 font-medium ${textClass}`}>
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          {label}
        </p>
        {(status === "behind" || status === "onTrack") && (
          <p className="text-muted">Planned by today: {planned}%</p>
        )}
      </div>
    </div>
  );
}
