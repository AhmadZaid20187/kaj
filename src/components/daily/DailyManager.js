"use client";

import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { Plus } from "lucide-react";
import { deleteDailyTask } from "@/actions/daily";
import DailyForm from "@/components/daily/DailyForm";
import DailyItem from "@/components/daily/DailyItem";
import DailyProgress from "@/components/daily/DailyProgress";
import useDailyTicks from "@/components/daily/useDailyTicks";
import { useLanguage } from "@/components/language/LanguageProvider";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import EmptyState from "@/components/ui/EmptyState";
import { formatDate } from "@/lib/dates";

// date is the day the tasks are shown for ("YYYY-MM-DD")
export default function DailyManager({ tasks, date }) {
  const { language, t } = useLanguage();
  const [shownTasks, handleTick] = useDailyTicks(tasks, date);
  const doneCount = shownTasks.filter(({ isDone }) => isDone).length;

  // As in ProjectsManager: the content stays while a modal closes
  const [toEdit, setToEdit] = useState(null); // null when adding
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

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
        {t("Add daily task")}
      </Button>

      <section aria-labelledby="day-heading" className="mt-8">
        <h2 id="day-heading" className="mb-1 text-lg font-semibold">
          {formatDate(date, language)}
        </h2>

        {tasks.length === 0 ? (
          <EmptyState
            title={t("No daily tasks yet")}
            text={t("Add something you want to do every day.")}
          />
        ) : (
          <>
            <DailyProgress doneCount={doneCount} count={tasks.length} />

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
            <Modal.CloseTrigger aria-label={t("Close")} />
            <DailyForm task={toEdit} onClose={() => setIsFormOpen(false)} />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title={t("Delete this daily task?")}
        successText={t("Daily task deleted.")}
        onDelete={() => deleteDailyTask(toDelete?.id)}
      >
        <p className="wrap-anywhere">
          {t('"{title}" and the days you did it will be deleted. You can\'t undo this.', {
            title: toDelete?.title ?? "",
          })}
        </p>
      </ConfirmDelete>
    </>
  );
}
