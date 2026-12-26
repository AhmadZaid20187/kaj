"use client";

import { useState, useTransition } from "react";
import { Button, Form, Input, Label, Spinner, TextField, toast } from "@heroui/react";
import { Trash2 } from "lucide-react";
import { createPlanEntry, deletePlanEntry } from "@/actions/plans";
import { useLanguage } from "@/components/language/LanguageProvider";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import FieldMessage from "@/components/ui/FieldMessage";
import { formatDate } from "@/lib/dates";
import { formatNumber } from "@/lib/i18n";
import { PLAN_NUMBER_DIGITS, formatAmount } from "@/lib/plans";

// lastDate is today, or the plan's last day when the plan is over
function EntryForm({ plan, lastDate }) {
  const { t } = useLanguage();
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
        toast.success(t("Added."));
        setAmount("");
      } catch {
        setError(t("Couldn't reach Kaj. Check your internet and try again."));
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
          <Label>{t("How many {unit}", { unit: plan.unit })}</Label>
          <Input variant="secondary" inputMode="numeric" />
          <FieldMessage />
        </TextField>
        <TextField type="date" value={date} onChange={setDate} isRequired fullWidth>
          <Label>{t("Date")}</Label>
          <Input variant="secondary" min={plan.startDate} max={lastDate} />
          <FieldMessage type="date" min={plan.startDate} max={lastDate} />
        </TextField>
        <Button type="submit" isPending={isPending} className="sm:mt-6">
          {isPending && <Spinner color="current" size="sm" aria-label={t("Loading")} />}
          {t("Add")}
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
  const { language, t } = useLanguage();
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  function openDelete(entry) {
    setToDelete(entry);
    setIsDeleteOpen(true);
  }

  return (
    <section aria-labelledby="entries-heading" className="mt-8">
      <h2 id="entries-heading" className="text-lg font-semibold">
        {t("What you did")}{" "}
        <span className="font-normal text-muted">
          {formatNumber(plan.entries.length, language)}
        </span>
      </h2>

      {today < plan.startDate ? (
        <p className="mt-3 text-sm text-muted">
          {t("You can add {unit} from {date}.", {
            unit: plan.unit,
            date: formatDate(plan.startDate, language),
          })}
        </p>
      ) : (
        <EntryForm
          plan={plan}
          lastDate={plan.endDate === null || today < plan.endDate ? today : plan.endDate}
        />
      )}

      {plan.entries.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {plan.entries.map((entry) => {
            const text = formatAmount(entry.amount, plan.unit, language);
            const date = formatDate(entry.date, language);
            return (
              <li key={entry.id} className="flex items-center gap-3 rounded-2xl bg-surface p-2 ps-4">
                <p className="min-w-0 flex-1 font-medium wrap-anywhere">{text}</p>
                <p className="text-sm text-muted">{date}</p>
                <Button
                  isIconOnly
                  size="sm"
                  variant="ghost"
                  aria-label={t("Delete {amount}, {date}", { amount: text, date })}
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
        title={t("Delete this amount?")}
        successText={t("Amount deleted.")}
        onDelete={() => deletePlanEntry(toDelete?.id)}
      >
        {toDelete && (
          <p>
            {t("{amount} on {date} will be deleted. You can't undo this.", {
              amount: formatAmount(toDelete.amount, plan.unit, language),
              date: formatDate(toDelete.date, language),
            })}
          </p>
        )}
      </ConfirmDelete>
    </section>
  );
}
