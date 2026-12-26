"use client";

import { startTransition, useOptimistic, useRef, useState } from "react";
import { Button, Input, Modal } from "@heroui/react";
import { createTask, deleteTask } from "@/actions/tasks";
import { useLanguage } from "@/components/language/LanguageProvider";
import PlanTaskItem from "@/components/plans/PlanTaskItem";
import TaskForm from "@/components/tasks/TaskForm";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { TASK_TITLE_MAX } from "@/lib/tasks";

const NONE = []; // the same list on every render

// The last row of the checklist. It doesn't wait for one task to be saved before the
// next one can be written.
function AddTask({ planId, onSaving }) {
  const { t } = useLanguage();
  const inputRef = useRef(null);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [failed, setFailed] = useState([]); // [{ id, title }], when the box was in use again

  async function save(taskTitle) {
    try {
      const result = await createTask({
        title: taskTitle,
        note: "",
        status: "todo",
        priority: "medium",
        projectId: null,
        planId,
        dueDate: null,
      });
      return result?.error ?? "";
    } catch {
      return t("Couldn't reach Kaj. Check your internet and try again.");
    }
  }

  function add(taskTitle) {
    setError("");
    startTransition(async () => {
      onSaving(taskTitle);
      const message = await save(taskTitle);
      if (!message) return;
      setError(message);
      // Give the text back, but never over the next task
      if (inputRef.current?.value === "") setTitle(taskTitle);
      else setFailed((list) => [...list, { id: crypto.randomUUID(), title: taskTitle }]);
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    inputRef.current.focus();
    if (!title.trim()) return;
    setTitle("");
    add(title);
  }

  function tryAgain({ id, title: failedTitle }) {
    setFailed((list) => list.filter((item) => item.id !== id));
    inputRef.current.focus();
    add(failedTitle);
  }

  return (
    <form onSubmit={handleSubmit} className="p-2">
      <div className="flex gap-2">
        <Input
          ref={inputRef}
          type="text"
          variant="secondary"
          className="min-w-0 flex-1"
          aria-label={t("New task")}
          placeholder={t("Write a task and press Enter")}
          autoComplete="off"
          enterKeyHint="done"
          maxLength={TASK_TITLE_MAX}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onKeyDown={(event) => {
            // Enter while a Bangla word is still being typed ends the word, not the task
            if (event.key === "Enter" && event.nativeEvent.isComposing) event.preventDefault();
          }}
        />
        <Button type="submit" className="shrink-0">
          {t("Add task")}
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
      {failed.length > 0 && (
        <ul aria-label={t("Not saved")} className="mt-2 flex flex-col gap-1 text-sm">
          {failed.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3">
              <span className="min-w-0 wrap-anywhere">{item.title}</span>
              <Button
                size="sm"
                variant="tertiary"
                className="shrink-0"
                aria-label={t("Try again: {title}", { title: item.title })}
                onPress={() => tryAgain(item)}
              >
                {t("Try again")}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

// The checklist of a plan that counts finished tasks, in the order the tasks were added
export default function PlanTasks({ planId, tasks, projects, plans, today }) {
  const { t } = useLanguage();
  // The titles that are being saved. React empties the list when they are in tasks.
  const [savingTitles, addSavingTitle] = useOptimistic(NONE, (list, title) => [...list, title]);

  // As in ProjectsManager: the content stays while a modal closes
  const [toEdit, setToEdit] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const projectById = new Map(projects.map((project) => [project.id, project]));
  const plan = plans.find(({ id }) => id === planId);
  const doneCount = tasks.filter(({ status }) => status === "done").length;

  function openForm(task) {
    setToEdit(task);
    setIsFormOpen(true);
  }

  function openDelete(task) {
    setToDelete(task);
    setIsDeleteOpen(true);
  }

  return (
    <section aria-labelledby="plan-tasks-heading" className="mt-8">
      <h2 id="plan-tasks-heading" aria-live="polite" className="text-lg font-semibold">
        {tasks.length === 0
          ? t("Tasks")
          : t("Tasks, {done} of {count} done", { done: doneCount, count: tasks.length })}
      </h2>

      <div className="mt-3 rounded-2xl bg-surface p-2">
        <ul aria-labelledby="plan-tasks-heading">
          {tasks.map((task) => (
            <PlanTaskItem
              key={task.id}
              // The form reads the project and the plan from the task
              task={{ ...task, project: projectById.get(task.projectId), plan }}
              today={today}
              onEdit={openForm}
              onDelete={openDelete}
            />
          ))}
          {savingTitles.map((title, index) => (
            <li key={index} className="min-h-11 py-2.5 ps-10 pe-2 wrap-anywhere text-muted">
              {title}
            </li>
          ))}
        </ul>
        <AddTask planId={planId} onSaving={addSavingTitle} />
      </div>

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger aria-label={t("Close")} />
            <TaskForm
              task={toEdit}
              projects={projects}
              plans={plans}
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
    </section>
  );
}
