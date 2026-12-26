"use client";

import { useTransition } from "react";
import { Button, Checkbox, Chip, toast } from "@heroui/react";
import { CalendarDays, CircleCheck, Flag, Pencil, Trash2 } from "lucide-react";
import { setTaskStatus } from "@/actions/tasks";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatDate } from "@/lib/dates";
import { PROJECT_COLORS } from "@/lib/projects";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/tasks";

const PRIORITY_COLORS = { high: "danger", medium: "warning", low: "default" };

// today is "YYYY-MM-DD" text too, so the dates can be compared as text
function DueDate({ dueDate, isDone, today }) {
  const { language, t } = useLanguage();
  const isLate = !isDone && dueDate < today;
  const isToday = !isDone && dueDate === today;

  function getText() {
    if (isToday) return t("Due today");
    const date = formatDate(dueDate, language);
    return isLate ? t("Late, due {date}", { date }) : t("Due {date}", { date });
  }

  return (
    <span className={`inline-flex items-center gap-1 ${isLate ? "font-medium text-danger" : ""}`}>
      <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
      {getText()}
    </span>
  );
}

// Without onEdit and onDelete, as on the Overview page, it has only the tick box
export default function TaskItem({ task, today, onEdit, onDelete }) {
  const { language, t } = useLanguage();
  const [isPending, startTransition] = useTransition();
  const { title, note, status, priority, project, plan, dueDate, completedDate } = task;
  const isDone = status === "done";
  const isTicked = isPending ? !isDone : isDone; // the new state shows while it is saving

  function handleTick(willBeDone) {
    startTransition(async () => {
      try {
        const result = await setTaskStatus({ id: task.id, status: willBeDone ? "done" : "todo" });
        if (result?.error) {
          toast.danger(result.error);
          return;
        }
        toast.success(willBeDone ? t("Task done.") : t("Task opened again."));
      } catch {
        toast.danger(t("Couldn't reach Kaj. Check your internet and try again."));
      }
    });
  }

  return (
    <li className="flex items-start gap-1 rounded-2xl bg-surface p-2">
      <Checkbox
        variant="secondary"
        aria-label={t("{title}, done", { title })}
        isSelected={isTicked}
        isDisabled={isPending}
        onChange={handleTick}
      >
        {/* The padding makes the box easy to tap */}
        <Checkbox.Content className="p-2.5">
          <Checkbox.Control className={`size-5 ${isTicked ? "" : "border-[1.5px] border-(--control-border)"}`}>
            <Checkbox.Indicator />
          </Checkbox.Control>
        </Checkbox.Content>
      </Checkbox>

      <div className="min-w-0 flex-1 py-2">
        <p className={`font-medium wrap-anywhere ${isDone ? "text-muted line-through" : ""}`}>
          {title}
        </p>
        {note && <p className="mt-1 text-sm whitespace-pre-line wrap-anywhere text-muted">{note}</p>}

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted">
          <Chip size="sm" variant="soft" color={PRIORITY_COLORS[priority]}>
            <span aria-hidden="true">{t(TASK_PRIORITIES[priority])}</span>
            <span className="sr-only">
              {t("{priority} priority", { priority: t(TASK_PRIORITIES[priority]) })}
            </span>
          </Chip>
          {status === "doing" && (
            <Chip size="sm" variant="soft" color="accent">
              {t(TASK_STATUSES.doing)}
            </Chip>
          )}
          {project && (
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: PROJECT_COLORS[project.color] }}
              />
              <span className="wrap-anywhere">{project.name}</span>
            </span>
          )}
          {plan && (
            <span className="inline-flex items-center gap-1">
              <Flag aria-hidden="true" className="size-4 shrink-0" />
              <span className="sr-only">{t("Plan: {title}", { title: plan.title })}</span>
              <span aria-hidden="true" className="wrap-anywhere">
                {plan.title}
              </span>
            </span>
          )}
          {dueDate && <DueDate dueDate={dueDate} isDone={isDone} today={today} />}
          {isDone && completedDate && (
            <span className="inline-flex items-center gap-1">
              <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
              {t("Done {date}", { date: formatDate(completedDate, language) })}
            </span>
          )}
        </div>
      </div>

      {onEdit && (
        <div className="flex">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label={t("Edit {title}", { title })}
            isDisabled={isPending}
            onPress={() => onEdit(task)}
          >
            <Pencil aria-hidden="true" className="size-4" />
          </Button>
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label={t("Delete {title}", { title })}
            isDisabled={isPending}
            onPress={() => onDelete(task)}
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}
    </li>
  );
}
