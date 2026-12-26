"use client";

import { useEffect, useRef } from "react";
import { Button, Checkbox } from "@heroui/react";
import { Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatTime } from "@/lib/daily";

// One plain row: the time, the rail, the tick box, then the title and note.
// hasTimeColumn keeps a task without a time in line with the ones that have one.
// Without onEdit and onDelete, as on the Overview page, it has only the tick box.
export default function DailyItem({ task, hasTimeColumn, onTick, onEdit, onDelete }) {
  const { language, t } = useLanguage();
  const { id, title, note, time, isDone, isSaving } = task;
  const boxRef = useRef(null);

  // The browser drops the keyboard focus from a disabled tick box. Give it back after
  // saving, unless the user has moved on to something else.
  const wasSaving = useRef(false);
  useEffect(() => {
    if (wasSaving.current && !isSaving && document.activeElement === document.body) {
      boxRef.current?.focus();
    }
    wasSaving.current = Boolean(isSaving);
  }, [isSaving]);

  return (
    <li className="daily-row flex min-h-11 rounded-lg hover:bg-foreground/5">
      {hasTimeColumn && (
        <>
          <p className="w-20 shrink-0 pe-3 pt-3 text-end text-sm text-muted tabular-nums">
            {time && formatTime(time, language)}
          </p>
          {/* The rail. Rows have no space between them, so it is one long line. */}
          <span aria-hidden="true" className={`w-px shrink-0 ${time ? "bg-(--segment)" : ""}`} />
        </>
      )}

      <Checkbox
        inputRef={boxRef}
        variant="secondary"
        aria-label={t("{title}, done", { title })}
        className="shrink-0 pt-0.5"
        isSelected={isDone}
        isDisabled={isSaving}
        onChange={(willBeDone) => onTick(id, willBeDone)}
      >
        {/* The box looks 18px, and the padding makes the area to tap 40px */}
        <Checkbox.Content className="p-2.75">
          <Checkbox.Control
            className={`size-4.5 ${isDone ? "" : "border-[1.5px] border-(--control-border)"}`}
          >
            <Checkbox.Indicator />
          </Checkbox.Control>
        </Checkbox.Content>
      </Checkbox>

      <div className={`min-w-0 flex-1 py-2.5 ${isDone ? "text-muted" : ""}`}>
        <p className="text-base wrap-anywhere">
          <span className="strike" data-done={isDone}>
            {title}
          </span>
        </p>
        {note && <p className="text-sm whitespace-pre-line wrap-anywhere text-muted">{note}</p>}
      </div>

      {onEdit && (
        <div className="daily-actions flex h-11 shrink-0 items-center">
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
