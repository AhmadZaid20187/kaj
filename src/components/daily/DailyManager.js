"use client";

import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { Plus } from "lucide-react";
import { deleteDailyTask } from "@/actions/daily";
import DailyForm from "@/components/daily/DailyForm";
import DailyProgress from "@/components/daily/DailyProgress";
import DailyRow from "@/components/daily/DailyRow";
import NowMarker from "@/components/daily/NowMarker";
import useDailyTicks from "@/components/daily/useDailyTicks";
import useDhakaNow from "@/components/daily/useDhakaNow";
import { useLanguage } from "@/components/language/LanguageProvider";
import ConfirmDelete from "@/components/ui/ConfirmDelete";

// date is the day the tasks are shown for ("YYYY-MM-DD"). Only today's list can be
// changed, and only the days that can still be saved can be ticked (canTick).
export default function DailyManager({ tasks, date, isToday, canTick }) {
  const { t } = useLanguage();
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

  // The tasks with a time come first (see getDailyTasks)
  const hasTimes = tasks.some(({ time }) => time);
  const rows = shownTasks.map((task) => (
    <DailyRow
      key={task.id}
      task={task}
      hasTimeColumn={hasTimes}
      onTick={canTick ? handleTick : undefined}
      onEdit={isToday ? openForm : undefined}
      onDelete={isToday ? openDelete : undefined}
    />
  ));

  // After the last task whose time has passed. Not on a page left open from an old day.
  const now = useDhakaNow();
  if (hasTimes && now.today === date) {
    const passedCount = tasks.filter(({ time }) => time && time <= now.time).length;
    rows.splice(passedCount, 0, <NowMarker key="now" time={now.time} />);
  }

  return (
    <>
      {tasks.length === 0 ? (
        <p className="mt-2 text-muted">
          {isToday ? t("You have no daily tasks yet.") : t("There were no daily tasks on this day.")}
        </p>
      ) : (
        <>
          <div className="mt-2">
            <DailyProgress doneCount={doneCount} count={tasks.length} isThin />
          </div>
          {!canTick && (
            <p className="mt-3 text-sm text-muted">{t("You can only change today and yesterday.")}</p>
          )}
          {/* On phones a little wider than the page, to leave more room for the titles */}
          <ul aria-label={t("Daily tasks")} className="-mx-2 mt-6 sm:mx-0">
            {rows}
          </ul>
        </>
      )}

      {isToday && (
        <Button variant="ghost" className="mt-3 -ms-2 text-muted" onPress={() => openForm(null)}>
          <Plus aria-hidden="true" className="size-4" />
          {t("Add daily task")}
        </Button>
      )}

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
