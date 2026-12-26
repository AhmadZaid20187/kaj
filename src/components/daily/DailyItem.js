"use client";

import { Clock } from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import TickBox from "@/components/ui/TickBox";
import { formatTime } from "@/lib/daily";

// A daily task as a card, on the Overview page. The Daily page uses DailyRow.
export default function DailyItem({ task, onTick }) {
  const { language, t } = useLanguage();
  const { id, title, note, time, isDone, isSaving } = task;

  return (
    <li className="flex items-start gap-1 rounded-2xl bg-surface p-2">
      <TickBox
        label={t("{title}, done", { title })}
        isDone={isDone}
        isSaving={isSaving}
        onChange={(willBeDone) => onTick(id, willBeDone)}
      />

      <div className="min-w-0 flex-1 py-2">
        {time && (
          <p className="mb-0.5 flex items-center gap-1 text-sm text-muted">
            <Clock aria-hidden="true" className="size-4" />
            {formatTime(time, language)}
          </p>
        )}
        <p className={`font-medium wrap-anywhere ${isDone ? "text-muted line-through" : ""}`}>
          {title}
        </p>
        {note && <p className="mt-1 text-sm whitespace-pre-line wrap-anywhere text-muted">{note}</p>}
      </div>
    </li>
  );
}
