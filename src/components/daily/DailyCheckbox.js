"use client";

import { useEffect, useRef } from "react";
import { Checkbox } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

// The tick box of a daily task, on the Daily and the Overview page.
// Without onTick it can be read, but not changed.
export default function DailyCheckbox({ task, onTick }) {
  const { t } = useLanguage();
  const { id, title, isDone, isSaving } = task;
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
    <Checkbox
      inputRef={boxRef}
      variant="secondary"
      aria-label={t("{title}, done", { title })}
      className="shrink-0"
      isSelected={isDone}
      isDisabled={isSaving}
      isReadOnly={!onTick}
      onChange={(willBeDone) => onTick?.(id, willBeDone)}
    >
      {/* The padding makes the box easy to tap */}
      <Checkbox.Content className="p-2.5">
        <Checkbox.Control className={`size-5 ${isDone ? "" : "border-[1.5px] border-muted"}`}>
          <Checkbox.Indicator />
        </Checkbox.Control>
      </Checkbox.Content>
    </Checkbox>
  );
}
