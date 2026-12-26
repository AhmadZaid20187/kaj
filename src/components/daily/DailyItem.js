"use client";

import { useEffect, useRef } from "react";
import { Button, Checkbox } from "@heroui/react";
import { Clock, Pencil, Trash2 } from "lucide-react";
import { formatTime } from "@/lib/daily";

// Without onEdit and onDelete, as on the Overview page, it has only the tick box
export default function DailyItem({ task, onTick, onEdit, onDelete }) {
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
    <li className="flex items-start gap-1 rounded-2xl bg-surface p-2">
      <Checkbox
        inputRef={boxRef}
        variant="secondary"
        aria-label={`${title}, done`}
        isSelected={isDone}
        isDisabled={isSaving}
        onChange={(willBeDone) => onTick(id, willBeDone)}
      >
        {/* The padding makes the box easy to tap */}
        <Checkbox.Content className="p-2.5">
          <Checkbox.Control className={`size-5 ${isDone ? "" : "border-[1.5px] border-(--control-border)"}`}>
            <Checkbox.Indicator />
          </Checkbox.Control>
        </Checkbox.Content>
      </Checkbox>

      <div className="min-w-0 flex-1 py-2">
        {time && (
          <p className="mb-0.5 flex items-center gap-1 text-sm text-muted">
            <Clock aria-hidden="true" className="size-4" />
            {formatTime(time)}
          </p>
        )}
        <p className={`font-medium wrap-anywhere ${isDone ? "text-muted line-through" : ""}`}>
          {title}
        </p>
        {note && <p className="mt-1 text-sm whitespace-pre-line wrap-anywhere text-muted">{note}</p>}
      </div>

      {onEdit && (
        <div className="flex">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label={`Edit ${title}`}
            onPress={() => onEdit(task)}
          >
            <Pencil aria-hidden="true" className="size-4" />
          </Button>
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label={`Delete ${title}`}
            onPress={() => onDelete(task)}
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}
    </li>
  );
}
