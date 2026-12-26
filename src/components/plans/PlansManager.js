"use client";

import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { deletePlan } from "@/actions/plans";
import { useLanguage } from "@/components/language/LanguageProvider";
import PlanCard from "@/components/plans/PlanCard";
import PlanForm from "@/components/plans/PlanForm";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import EmptyState from "@/components/ui/EmptyState";

export default function PlansManager({ plans, today }) {
  const { t } = useLanguage();
  // As in ProjectsManager: the content stays while a modal closes
  const [toEdit, setToEdit] = useState(null); // null when adding
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  function openForm(plan) {
    setToEdit(plan);
    setIsFormOpen(true);
  }

  function openDelete(plan) {
    setToDelete(plan);
    setIsDeleteOpen(true);
  }

  return (
    <>
      <Button className="mt-4" onPress={() => openForm(null)}>
        <Plus aria-hidden="true" className="size-4" />
        {t("Add plan")}
      </Button>

      {plans.length === 0 ? (
        <EmptyState title={t("No plans yet")} text={t("Add a goal for one day, for some months, or for a lifetime.")} />
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan}>
              <Button
                isIconOnly
                size="sm"
                variant="ghost"
                aria-label={t("Edit {title}", { title: plan.title })}
                onPress={() => openForm(plan)}
              >
                <Pencil aria-hidden="true" className="size-4" />
              </Button>
              <Button
                isIconOnly
                size="sm"
                variant="ghost"
                aria-label={t("Delete {title}", { title: plan.title })}
                onPress={() => openDelete(plan)}
              >
                <Trash2 aria-hidden="true" className="size-4" />
              </Button>
            </PlanCard>
          ))}
        </ul>
      )}

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger aria-label={t("Close")} />
            <PlanForm plan={toEdit} today={today} onClose={() => setIsFormOpen(false)} />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title={t("Delete this plan?")}
        successText={t("Plan deleted.")}
        onDelete={() => deletePlan(toDelete?.id)}
      >
        <p className="wrap-anywhere">
          {toDelete?.kind === "number"
            ? t('"{title}" will be deleted with all its amounts. You can\'t undo this.', {
                title: toDelete.title,
              })
            : t('"{title}" will be deleted. Its tasks will stay. You can\'t undo this.', {
                title: toDelete?.title ?? "",
              })}
        </p>
      </ConfirmDelete>
    </>
  );
}
