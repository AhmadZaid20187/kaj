"use client";

import { Button } from "@heroui/react";
import { Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import ProjectName from "@/components/projects/ProjectName";
import DueDate from "@/components/tasks/DueDate";
import useTaskTick from "@/components/tasks/useTaskTick";
import TickBox from "@/components/ui/TickBox";

// One row of the checklist on a plan's page
export default function PlanTaskItem({ task, today, onEdit, onDelete }) {
  const { t } = useLanguage();
  const { isTicked, isSaving, handleTick } = useTaskTick(task);
  const { title, project, dueDate } = task;

  return (
    <li className="hover-row flex min-h-11 rounded-lg hover:bg-foreground/5">
      <div className="pt-0.5">
        <TickBox
          label={t("{title}, done", { title })}
          isDone={isTicked}
          isSaving={isSaving}
          onChange={handleTick}
        />
      </div>

      <div className={`min-w-0 flex-1 py-2.5 ${isTicked ? "text-muted" : ""}`}>
        <p className="wrap-anywhere">
          <span className="strike" data-done={isTicked}>
            {title}
          </span>
        </p>
        {(dueDate || project) && (
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            {dueDate && <DueDate dueDate={dueDate} isDone={isTicked} today={today} />}
            {project && <ProjectName project={project} />}
          </p>
        )}
      </div>

      <div className="hover-actions flex h-11 shrink-0 items-center">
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
    </li>
  );
}
