"use client";

import { Button, Chip } from "@heroui/react";
import { CircleCheck, Flag, Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import ProjectName from "@/components/projects/ProjectName";
import DueDate from "@/components/tasks/DueDate";
import useTaskTick from "@/components/tasks/useTaskTick";
import TickBox from "@/components/ui/TickBox";
import { formatDate } from "@/lib/dates";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/tasks";

const PRIORITY_COLORS = { high: "danger", medium: "warning", low: "default" };

// Without onEdit and onDelete, as on the Overview page, it has only the tick box
export default function TaskItem({ task, today, onEdit, onDelete }) {
  const { language, t } = useLanguage();
  const { isTicked, isSaving, handleTick } = useTaskTick(task);
  const { title, note, status, priority, project, plan, dueDate, completedDate } = task;
  const isDone = status === "done";

  return (
    <li className="flex items-start gap-1 rounded-2xl bg-surface p-2">
      <TickBox
        label={t("{title}, done", { title })}
        isDone={isTicked}
        isSaving={isSaving}
        onChange={handleTick}
      />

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
          {project && <ProjectName project={project} />}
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
            isDisabled={isSaving}
            onPress={() => onEdit(task)}
          >
            <Pencil aria-hidden="true" className="size-4" />
          </Button>
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label={t("Delete {title}", { title })}
            isDisabled={isSaving}
            onPress={() => onDelete(task)}
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}
    </li>
  );
}
