"use client";

import { ProgressBar } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

// "2 of 5 done" with a thin bar. count must be above 0.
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
        color={doneCount === count ? "success" : "accent"}
        size="sm"
        className="mt-2"
      >
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
    </>
  );
}
