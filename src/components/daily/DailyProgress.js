"use client";

import { ProgressBar } from "@heroui/react";

// "2 of 5 done" with a thin amber line. count must be above 0.
export default function DailyProgress({ doneCount, count }) {
  return (
    <>
      <p className="text-sm text-muted">
        {doneCount} of {count} done
      </p>
      <ProgressBar
        aria-label="Daily tasks done"
        value={doneCount}
        maxValue={count}
        valueLabel={`${doneCount} of ${count}`}
        color="accent"
        className="mt-2"
      >
        <ProgressBar.Track className="h-0.5">
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
    </>
  );
}
