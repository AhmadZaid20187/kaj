"use client";

import { Button } from "@heroui/react";
import { Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import TickBox from "@/components/ui/TickBox";
import { formatTime } from "@/lib/daily";

// A daily task as a plain row, on the Daily page: the time, the rail, the tick box,
// then the title and note. hasTimeColumn keeps a task without a time in line with
// the ones that have one. Without onTick the tick box is read-only, and without onEdit
// and onDelete there are no buttons.
export default function DailyRow({ task, hasTimeColumn, onTick, onEdit, onDelete }) {
  const { language, t } = useLanguage();
  const { id, title, note, time, isDone, isSaving } = task;

  return (
    <li className="hover-row flex min-h-11 rounded-lg hover:bg-foreground/5">
      {hasTimeColumn && (
        <>
          <p className="w-24 shrink-0 pe-3 pt-2.5 text-end text-base text-muted tabular-nums">
            {time && formatTime(time, language)}
          </p>
          {/* The rail. Rows have no space between them, so it is one long line. */}
          <span aria-hidden="true" className={`w-px shrink-0 ${time ? "bg-foreground/20" : ""}`} />
        </>
      )}

      <div className="pt-0.5">
        <TickBox
          label={t("{title}, done", { title })}
          isDone={isDone}
          isSaving={isSaving}
          onChange={onTick && ((willBeDone) => onTick(id, willBeDone))}
        />
      </div>

      <div className={`min-w-0 flex-1 py-2.5 ${isDone ? "text-muted" : ""}`}>
        <p className="wrap-anywhere">
          <span className="strike" data-done={isDone}>
            {title}
          </span>
        </p>
        {note && <p className="text-sm whitespace-pre-line wrap-anywhere text-muted">{note}</p>}
      </div>

      {onEdit && (
        <div className="hover-actions flex h-11 shrink-0 items-center">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label={t("Edit {title}", { title })}
            onPress={() => onEdit(task)}
          >
            <Pencil aria-hidden="true" className="size-4" />
          </Button>
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label={t("Delete {title}", { title })}
            onPress={() => onDelete(task)}
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}
    </li>
  );
}
