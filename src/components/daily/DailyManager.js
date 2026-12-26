"use client";

import { startTransition, useOptimistic, useState } from "react";
import { Button, Modal, ProgressBar, toast } from "@heroui/react";
import { Plus } from "lucide-react";
import { deleteDailyTask, setDailyTaskDone } from "@/actions/daily";
import DailyForm from "@/components/daily/DailyForm";
import DailyItem from "@/components/daily/DailyItem";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import EmptyState from "@/components/ui/EmptyState";
import { formatDate, formatShortDate } from "@/lib/dates";

// date is the day the tasks are shown for ("YYYY-MM-DD")
export default function DailyManager({ tasks, date }) {
  // While a tick is saving, the list and the count show the new state. After that
  // React goes back to the saved tasks, so a tick that failed is undone by itself.
  const [shownTasks, showTick] = useOptimistic(tasks, (current, { id, isDone }) =>
    current.map((task) => (task.id === id ? { ...task, isDone, isSaving: true } : task)),
  );
  const doneCount = shownTasks.filter(({ isDone }) => isDone).length;

  // As in ProjectsManager: the content stays while a modal closes
  const [toEdit, setToEdit] = useState(null); // null when adding
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  function handleTick(id, isDone) {
    startTransition(async () => {
      showTick({ id, isDone });
      try {
        const result = await setDailyTaskDone({ id, date, isDone });
        if (result?.error) {
          toast.danger(result.error);
          return;
        }
        // With the day, because after midnight the page moves on to the new one
        toast.success(`${isDone ? "Done" : "Not done"} for ${formatShortDate(date)}.`);
      } catch {
        toast.danger("Couldn't reach Kaj. Check your internet and try again.");
      }
    });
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
        Add daily task
      </Button>

      <section aria-labelledby="day-heading" className="mt-8">
        <h2 id="day-heading" className="text-lg font-semibold">
          {formatDate(date)}
        </h2>

        {tasks.length === 0 ? (
          <EmptyState title="No daily tasks yet" text="Add something you want to do every day." />
        ) : (
          <>
            <p className="mt-1 text-sm text-muted">
              {doneCount} of {tasks.length} done
            </p>
            <ProgressBar
              aria-label="Daily tasks done"
              value={doneCount}
              maxValue={tasks.length}
              valueLabel={`${doneCount} of ${tasks.length}`}
              color={doneCount === tasks.length ? "success" : "accent"}
              size="sm"
              className="mt-2"
            >
              <ProgressBar.Track>
                <ProgressBar.Fill />
              </ProgressBar.Track>
            </ProgressBar>

            <ul className="mt-4 flex flex-col gap-3">
              {shownTasks.map((task) => (
                <DailyItem
                  key={task.id}
                  task={task}
                  onTick={handleTick}
                  onEdit={openForm}
                  onDelete={openDelete}
                />
              ))}
            </ul>
          </>
        )}
      </section>

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <DailyForm task={toEdit} onClose={() => setIsFormOpen(false)} />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete this daily task?"
        successText="Daily task deleted."
        onDelete={() => deleteDailyTask(toDelete?.id)}
      >
        <p className="wrap-anywhere">
          &quot;{toDelete?.title}&quot; and the days you did it will be deleted. You can&apos;t undo
          this.
        </p>
      </ConfirmDelete>
    </>
  );
}
