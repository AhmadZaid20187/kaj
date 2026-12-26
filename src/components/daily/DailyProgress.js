"use client";

import { ProgressBar } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

// "2 of 5 done" with a thin amber line. count must be above 0.
export default function DailyProgress({ doneCount, count }) {
  const { t } = useLanguage();
  const text = t("{done} of {count} done", { done: doneCount, count });

  return (
    <>
      <p className="text-sm text-muted">{text}</p>
      <ProgressBar
        aria-label={t("Daily tasks done")}
        value={doneCount}
        maxValue={count}
        valueLabel={text}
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
