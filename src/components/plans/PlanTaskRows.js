"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { Button, Input } from "@heroui/react";
import { Plus, X } from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import TickBox from "@/components/ui/TickBox";
import { PLAN_TASKS_MAX } from "@/lib/plans";
import { TASK_TITLE_MAX } from "@/lib/tasks";

export const newTaskRow = () => ({ id: crypto.randomUUID(), title: "", isDone: false });

// The tasks of a new plan, inside the plan form. rows is a list of newTaskRow().
export default function PlanTaskRows({ rows, onChange }) {
  const { t } = useLanguage();
  const listRef = useRef(null);
  const addRef = useRef(null);
  const isFull = rows.length >= PLAN_TASKS_MAX;

  // Shows the new rows at once, so the text box to go to is already there
  function changeRows(newRows, focusIndex) {
    flushSync(() => onChange(newRows));
    const box = listRef.current.querySelectorAll("input[type=text]")[focusIndex];
    (box ?? addRef.current).focus();
  }

  function addRow(index) {
    if (!isFull) changeRows(rows.toSpliced(index, 0, newTaskRow()), index);
  }

  // Goes to the row above, or to the new first row
  function removeRow(index) {
    changeRows(rows.toSpliced(index, 1), Math.max(0, index - 1));
  }

  function updateRow(id, changes) {
    onChange(rows.map((row) => (row.id === id ? { ...row, ...changes } : row)));
  }

  // For the tick box and the text box: Enter in one of them would save the plan
  function handleKeyDown(event, index) {
    if (event.target.tagName !== "INPUT") return;
    if (event.nativeEvent.isComposing) return; // a Bangla word is still being typed
    if (event.key === "Enter") {
      event.preventDefault();
      if (!event.repeat) addRow(index + 1);
    }
    // Not while the key is held down to clear the text
    const isEmptyText = event.target.type === "text" && event.target.value === "";
    if (event.key === "Backspace" && isEmptyText && !event.repeat) {
      event.preventDefault(); // it would also delete a letter in the row above
      removeRow(index);
    }
  }

  return (
    <div role="group" aria-labelledby="plan-tasks-label">
      <p id="plan-tasks-label" className="text-sm font-medium">
        {t("Tasks")}
      </p>
      <ul ref={listRef} className="mt-1 -ms-2.5 flex flex-col gap-1">
        {rows.map(({ id, title, isDone }, index) => {
          const number = index + 1;
          return (
            <li
              key={id}
              className="flex items-center"
              onKeyDownCapture={(event) => handleKeyDown(event, index)}
            >
              <TickBox
                label={t("Task {number}, done", { number })}
                isDone={isDone}
                onChange={(willBeDone) => updateRow(id, { isDone: willBeDone })}
              />
              <Input
                type="text"
                variant="secondary"
                className="min-w-0 flex-1"
                aria-label={t("Task {number}", { number })}
                autoComplete="off"
                enterKeyHint="next"
                maxLength={TASK_TITLE_MAX}
                value={title}
                onChange={(event) => updateRow(id, { title: event.target.value })}
              />
              <Button
                isIconOnly
                size="sm"
                variant="ghost"
                className="ms-1 shrink-0"
                aria-label={t("Remove task {number}", { number })}
                onPress={() => removeRow(index)}
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            </li>
          );
        })}
      </ul>
      <Button
        ref={addRef}
        size="sm"
        variant="ghost"
        className="mt-1 -ms-2 text-muted"
        isDisabled={isFull}
        onPress={() => addRow(rows.length)}
      >
        <Plus aria-hidden="true" className="size-4" />
        {t("Add task")}
      </Button>
      <p role="status" className="text-xs text-muted">
        {isFull && t("That is the most: {max} tasks. You can add more on the plan's page.", { max: PLAN_TASKS_MAX })}
      </p>
    </div>
  );
}
