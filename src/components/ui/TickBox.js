"use client";

import { useEffect, useRef } from "react";
import { Checkbox } from "@heroui/react";

// The tick box of a task. label is for screen readers. Without onChange it can be read,
// but not changed.
export default function TickBox({ label, isDone, isSaving = false, onChange }) {
  const boxRef = useRef(null);

  // The browser drops the keyboard focus from a disabled tick box. Give it back after
  // saving, unless the user has moved on to something else.
  const wasSaving = useRef(false);
  useEffect(() => {
    if (wasSaving.current && !isSaving && document.activeElement === document.body) {
      boxRef.current?.focus();
    }
    wasSaving.current = isSaving;
  }, [isSaving]);

  return (
    <Checkbox
      inputRef={boxRef}
      variant="secondary"
      aria-label={label}
      className="shrink-0"
      isSelected={isDone}
      isDisabled={isSaving}
      isReadOnly={!onChange}
      onChange={onChange}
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
