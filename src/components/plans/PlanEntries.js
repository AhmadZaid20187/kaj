"use client";

import { useState, useTransition } from "react";
import { Button, FieldError, Form, Input, Label, Spinner, TextField, toast } from "@heroui/react";
import { Trash2 } from "lucide-react";
import { createPlanEntry, deletePlanEntry } from "@/actions/plans";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { formatDate } from "@/lib/dates";
import { PLAN_NUMBER_DIGITS, formatAmount } from "@/lib/plans";

// lastDate is today, or the plan's last day when the plan is over
function EntryForm({ plan, lastDate }) {
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(lastDate);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");

    startTransition(async () => {
      try {
        const result = await createPlanEntry({ planId: plan.id, amount, date });
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success("Added.");
        setAmount("");
      } catch {
        setError("Couldn't reach Kaj. Check your internet and try again.");
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="mt-3 rounded-2xl bg-surface p-4">
      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-[1fr_1fr_auto]">
        <TextField
          value={amount}
          onChange={setAmount}
          isRequired
          fullWidth
          autoComplete="off"
          maxLength={PLAN_NUMBER_DIGITS}
        >
          <Label>How many {plan.unit}</Label>
          <Input variant="secondary" inputMode="numeric" />
          <FieldError />
        </TextField>
        <TextField type="date" value={date} onChange={setDate} isRequired fullWidth>
          <Label>Date</Label>
          <Input variant="secondary" min={plan.startDate} max={lastDate} />
          <FieldError />
        </TextField>
        <Button type="submit" isPending={isPending} className="sm:mt-6">
          {isPending && <Spinner color="current" size="sm" />}
          Add
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {error}
        </p>
      )}
    </Form>
  );
}

// For a number plan: the form to add an amount, and everything added so far
export default function PlanEntries({ plan, today }) {
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  function openDelete(entry) {
    setToDelete(entry);
    setIsDeleteOpen(true);
  }

  return (
    <section aria-labelledby="entries-heading" className="mt-8">
      <h2 id="entries-heading" className="text-lg font-semibold">
        What you did <span className="font-normal text-muted">{plan.entries.length}</span>
      </h2>

      {today < plan.startDate ? (
        <p className="mt-3 text-sm text-muted">
          You can add {plan.unit} from {formatDate(plan.startDate)}.
        </p>
      ) : (
        <EntryForm plan={plan} lastDate={today < plan.endDate ? today : plan.endDate} />
      )}

      {plan.entries.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {plan.entries.map((entry) => {
            const text = formatAmount(entry.amount, plan.unit);
            return (
              <li key={entry.id} className="flex items-center gap-3 rounded-2xl bg-surface p-2 ps-4">
                <p className="min-w-0 flex-1 font-medium wrap-anywhere">{text}</p>
                <p className="text-sm text-muted">{formatDate(entry.date)}</p>
                <Button
                  isIconOnly
                  size="sm"
                  variant="ghost"
                  aria-label={`Delete ${text}, ${formatDate(entry.date)}`}
                  onPress={() => openDelete(entry)}
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                </Button>
              </li>
            );
          })}
        </ul>
      )}

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete this amount?"
        successText="Amount deleted."
        onDelete={() => deletePlanEntry(toDelete?.id)}
      >
        {toDelete && (
          <p>
            {formatAmount(toDelete.amount, plan.unit)} on {formatDate(toDelete.date)} will be
            deleted. You can&apos;t undo this.
          </p>
        )}
      </ConfirmDelete>
    </section>
  );
}
