"use client";

import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { Plus } from "lucide-react";
import { deleteTimeEntry } from "@/actions/time";
import { useLanguage } from "@/components/language/LanguageProvider";
import TimeForm from "@/components/report/TimeForm";
import TimeRow from "@/components/report/TimeRow";
import TimeSummary from "@/components/report/TimeSummary";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { formatMinutes } from "@/lib/time";

// The time entries of one day ("YYYY-MM-DD"). Give it the day as the key, so a form that
// is open never saves to another day.
export default function TimeManager({ entries, date, projects }) {
  const { t } = useLanguage();
  const allMinutes = entries.reduce((sum, { minutes }) => sum + minutes, 0);

  // As in ProjectsManager: the content stays while a modal closes
  const [toEdit, setToEdit] = useState(null); // null when adding
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  function openForm(entry) {
    setToEdit(entry);
    setIsFormOpen(true);
  }

  function openDelete(entry) {
    setToDelete(entry);
    setIsDeleteOpen(true);
  }

  return (
    <section aria-labelledby="time-heading" className="mt-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="time-heading" className="text-lg font-semibold">
          {t("Time")}{" "}
          {allMinutes > 0 && (
            <span className="font-normal text-muted">{formatMinutes(allMinutes, t)}</span>
          )}
        </h2>
        <Button onPress={() => openForm(null)}>
          <Plus aria-hidden="true" className="size-4" />
          {t("Add time")}
        </Button>
      </div>

      <div className="mt-3 rounded-2xl bg-surface p-4">
        {entries.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted">{t("No time added for this day.")}</p>
        ) : (
          <>
            <TimeSummary entries={entries} />
            <ul aria-label={t("Time")} className="-mx-2 mt-4 border-t pt-2">
              {entries.map((entry) => (
                <TimeRow key={entry.id} entry={entry} onEdit={openForm} onDelete={openDelete} />
              ))}
            </ul>
          </>
        )}
      </div>

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger aria-label={t("Close")} />
            <TimeForm
              entry={toEdit}
              date={date}
              projects={projects}
              onClose={() => setIsFormOpen(false)}
            />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title={t("Delete this time?")}
        successText={t("Time deleted.")}
        onDelete={() => deleteTimeEntry(toDelete?.id)}
      >
        <p className="wrap-anywhere">
          {t('"{title}" will be deleted. You can\'t undo this.', { title: toDelete?.title ?? "" })}
        </p>
      </ConfirmDelete>
    </section>
  );
}
