"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Modal } from "@heroui/react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { deletePlan } from "@/actions/plans";
import PlanForm from "@/components/plans/PlanForm";
import PlanProgress from "@/components/plans/PlanProgress";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import EmptyState from "@/components/ui/EmptyState";
import { formatDate } from "@/lib/dates";

export default function PlansManager({ plans, today }) {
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
        Add plan
      </Button>

      {plans.length === 0 ? (
        <EmptyState title="No plans yet" text="Add a goal for the next month, or for up to a year." />
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {plans.map((plan) => (
            <li key={plan.id} className="flex flex-col justify-between gap-4 rounded-2xl bg-surface p-4">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="font-medium wrap-anywhere">
                    <Link
                      href={`/dashboard/plans/${plan.id}`}
                      className="-my-2 inline-block rounded-lg py-2 underline-offset-4 hover:underline"
                    >
                      {plan.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted">
                    {formatDate(plan.startDate)} to {formatDate(plan.endDate)}
                  </p>
                </div>
                <div className="flex">
                  <Button
                    isIconOnly
                    size="sm"
                    variant="ghost"
                    aria-label={`Edit ${plan.title}`}
                    onPress={() => openForm(plan)}
                  >
                    <Pencil aria-hidden="true" className="size-4" />
                  </Button>
                  <Button
                    isIconOnly
                    size="sm"
                    variant="ghost"
                    aria-label={`Delete ${plan.title}`}
                    onPress={() => openDelete(plan)}
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </div>
              <PlanProgress plan={plan} />
            </li>
          ))}
        </ul>
      )}

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <PlanForm plan={toEdit} today={today} onClose={() => setIsFormOpen(false)} />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete this plan?"
        successText="Plan deleted."
        onDelete={() => deletePlan(toDelete?.id)}
      >
        <p className="wrap-anywhere">
          &quot;{toDelete?.title}&quot; will be deleted
          {toDelete?.kind === "number" ? " with all its amounts" : ". Its tasks will stay"}. You
          can&apos;t undo this.
        </p>
      </ConfirmDelete>
    </>
  );
}
