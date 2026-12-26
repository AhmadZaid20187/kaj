"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Modal } from "@heroui/react";
import { Plus } from "lucide-react";
import { deleteTask } from "@/actions/tasks";
import { useLanguage } from "@/components/language/LanguageProvider";
import TaskFilters from "@/components/tasks/TaskFilters";
import TaskForm from "@/components/tasks/TaskForm";
import TaskItem from "@/components/tasks/TaskItem";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import EmptyState from "@/components/ui/EmptyState";
import { formatNumber } from "@/lib/i18n";
import { DONE_MAX, DONE_STEP, NO_FILTERS, toQueryString } from "@/lib/task-filters";

function getUrl(filters, doneLimit) {
  const query = toQueryString(filters, doneLimit);
  return query ? `/dashboard/tasks?${query}` : "/dashboard/tasks";
}

// Used by the Tasks page, which sets filters and doneLimit, and by a plan's page,
// which sets newTaskPlanId and has no filters
export default function TasksManager({
  openTasks, doneTasks, doneCount, hasTasks, filters, doneLimit, projects, plans, newTaskPlanId, today,
}) {
  const { language, t } = useLanguage();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // As in ProjectsManager: the content stays while a modal closes
  const [toEdit, setToEdit] = useState(null); // null when adding
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const projectById = new Map(projects.map((project) => [project.id, project]));
  const planById = new Map(plans.map((plan) => [plan.id, plan]));

  const hasFilters = toQueryString(filters ?? NO_FILTERS) !== "";
  // With filters, a list without results is left out
  const sections = [
    { id: "open", title: t("Open"), count: openTasks.length, tasks: openTasks, empty: t("No open tasks.") },
    { id: "done", title: t("Done"), count: doneCount, tasks: doneTasks, empty: t("No done tasks yet.") },
  ].filter(({ count }) => count > 0 || !hasFilters);

  const canShowMore = filters && doneCount > doneTasks.length && doneLimit < DONE_MAX;
  const moreUrl = canShowMore && getUrl(filters, Math.min(doneLimit + DONE_STEP, DONE_MAX));

  // In a transition, so the old list stays (a little lighter) until the new one is here
  function goTo(url) {
    startTransition(() => router.replace(url, { scroll: false }));
  }

  function openForm(task) {
    setToEdit(task);
    setIsFormOpen(true);
  }

  function openDelete(task) {
    setToDelete(task);
    setIsDeleteOpen(true);
  }

  return (
    <>
      <Button className="mt-4" onPress={() => openForm(null)}>
        <Plus aria-hidden="true" className="size-4" />
        {t("Add task")}
      </Button>

      {filters && hasTasks && (
        <TaskFilters
          filters={filters}
          projects={projects}
          isPending={isPending}
          onApply={(nextFilters) => goTo(getUrl(nextFilters))}
        />
      )}

      <div
        aria-busy={isPending}
        className={`transition-opacity ${isPending ? "opacity-50" : ""}`}
      >
        {!hasTasks && (
          <EmptyState title={t("No tasks yet")} text={t("Add your first task to see it here.")} />
        )}
        {hasTasks && sections.length === 0 && (
          <EmptyState
            title={t("No results")}
            text={t("No tasks match these filters. Try changing or clearing them.")}
          />
        )}
        {hasTasks &&
          sections.map(({ id, title, count, tasks, empty }) => (
            <section key={id} aria-labelledby={`${id}-heading`} className="mt-8">
              <h2 id={`${id}-heading`} className="text-lg font-semibold">
                {title}{" "}
                <span className="font-normal text-muted">{formatNumber(count, language)}</span>
              </h2>
              {count > tasks.length && (
                <p className="text-sm text-muted">
                  {t("Only the latest {count} are shown.", { count: tasks.length })}
                </p>
              )}
              {tasks.length === 0 ? (
                <p className="mt-3 text-sm text-muted">{empty}</p>
              ) : (
                <ul className="mt-3 flex flex-col gap-3">
                  {tasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={{
                        ...task,
                        project: projectById.get(task.projectId),
                        plan: planById.get(task.planId),
                      }}
                      today={today}
                      onEdit={openForm}
                      onDelete={openDelete}
                    />
                  ))}
                </ul>
              )}
              {id === "done" && moreUrl && (
                <Link
                  href={moreUrl}
                  prefetch={false}
                  className="button button--secondary mt-3"
                  onNavigate={(event) => {
                    event.preventDefault();
                    goTo(moreUrl);
                  }}
                >
                  {t("Show more")}
                </Link>
              )}
            </section>
          ))}
      </div>

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger aria-label={t("Close")} />
            <TaskForm
              task={toEdit}
              projects={projects}
              plans={plans}
              newTaskPlanId={newTaskPlanId}
              onClose={() => setIsFormOpen(false)}
            />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title={t("Delete this task?")}
        successText={t("Task deleted.")}
        onDelete={() => deleteTask(toDelete?.id)}
      >
        <p className="wrap-anywhere">
          {t('"{title}" will be deleted. You can\'t undo this.', { title: toDelete?.title ?? "" })}
        </p>
      </ConfirmDelete>
    </>
  );
}
