"use client";

import { useRef, useState, useTransition } from "react";
import {
  Button, Form, Input, Label, Modal, Spinner, TextArea, TextField, toast,
} from "@heroui/react";
import { createPlan, updatePlan } from "@/actions/plans";
import { useLanguage } from "@/components/language/LanguageProvider";
import PlanTaskRows, { newTaskRow } from "@/components/plans/PlanTaskRows";
import FieldMessage from "@/components/ui/FieldMessage";
import SelectField from "@/components/ui/SelectField";
import { MAX_DATE, MIN_DATE, isValidDate } from "@/lib/dates";
import { markText, toBanglaDigits } from "@/lib/i18n";
import {
  PLAN_KINDS, PLAN_NOTE_MAX, PLAN_NUMBER_DIGITS, PLAN_TITLE_MAX, PLAN_UNIT_MAX, getPlanEnd,
} from "@/lib/plans";
import { toOptions } from "@/lib/tasks";

// getEnd gives the end date from the start date. A lifetime plan has none.
const LENGTHS = [
  { label: markText("Daily|plan"), getEnd: (startDate) => startDate },
  { label: markText("1 month"), getEnd: (startDate) => getPlanEnd(startDate, 1) },
  { label: markText("3 months"), getEnd: (startDate) => getPlanEnd(startDate, 3) },
  { label: markText("6 months"), getEnd: (startDate) => getPlanEnd(startDate, 6) },
  { label: markText("1 year"), getEnd: (startDate) => getPlanEnd(startDate, 12) },
  { label: markText("Lifetime"), getEnd: () => null },
];

// The inside of the add/edit modal. With a plan it edits, without it adds.
export default function PlanForm({ plan, today, onClose }) {
  const { language, t } = useLanguage();
  // The number box starts with the digits of the language. People can type both.
  const showDigits = (number) => (language === "bn" ? toBanglaDigits(number) : String(number));
  const [title, setTitle] = useState(plan?.title ?? "");
  const [kind, setKind] = useState(plan?.kind ?? "tasks");
  const [target, setTarget] = useState(plan?.kind === "number" ? showDigits(plan.target) : "");
  const [unit, setUnit] = useState(plan?.unit ?? "");
  const [taskRows, setTaskRows] = useState(() => [newTaskRow()]);
  const [startDate, setStartDate] = useState(plan?.startDate ?? today);
  const [endDate, setEndDate] = useState(plan ? plan.endDate : getPlanEnd(today, 1));
  const [note, setNote] = useState(plan?.note ?? "");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  // Also true while the form closes, so a second quick click can't save another plan
  const isSent = useRef(false);

  const hasStart = isValidDate(startDate);

  function changeStart(newStart) {
    if (endDate === startDate) setEndDate(newStart); // a daily plan stays one day
    setStartDate(newStart);
  }

  const checkDate = (value) =>
    value && !isValidDate(value) ? t("Choose a valid date.") : null;

  function handleSubmit(event) {
    event.preventDefault();
    if (isSent.current) return;
    isSent.current = true;
    setError("");

    startTransition(async () => {
      try {
        const input = { title, kind, target, unit, startDate, endDate, note };
        const tasks = taskRows
          .filter((row) => row.title.trim())
          .map((row) => ({ title: row.title, isDone: row.isDone }));
        const result = plan
          ? await updatePlan({ id: plan.id, ...input })
          : await createPlan({ ...input, tasks });
        if (result?.error) {
          isSent.current = false;
          setError(result.error);
          return;
        }
        toast.success(plan ? t("Plan saved.") : t("Plan added."));
        onClose();
      } catch {
        isSent.current = false;
        setError(t("Couldn't reach Kaj. Check your internet and try again."));
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <Modal.Header>
        <Modal.Heading>{plan ? t("Edit plan") : t("New plan")}</Modal.Heading>
      </Modal.Header>

      <Modal.Body className="flex flex-col gap-4 p-1">
        <TextField
          value={title}
          onChange={setTitle}
          isRequired
          fullWidth
          autoFocus
          autoComplete="off"
          maxLength={PLAN_TITLE_MAX}
          validate={(value) => (value && !value.trim() ? t("Enter a goal.") : null)}
        >
          <Label>{t("Goal")}</Label>
          <Input variant="secondary" placeholder={t("Read 12 books")} />
          <FieldMessage />
        </TextField>

        {!plan && (
          <div>
            <SelectField
              label={t("Count progress by")}
              value={kind}
              onChange={setKind}
              options={toOptions(PLAN_KINDS, t)}
            />
            <p className="mt-1 text-xs text-muted">
              {kind === "tasks"
                ? t("Write the tasks below. Each one you finish counts.")
                : t("Add amounts, such as 3 books, until you reach your number.")}{" "}
              {t("You can't change this later.")}
            </p>
          </div>
        )}

        {!plan && kind === "tasks" && <PlanTaskRows rows={taskRows} onChange={setTaskRows} />}

        {kind === "number" && (
          <div className="grid grid-cols-2 gap-4">
            <TextField
              value={target}
              onChange={setTarget}
              isRequired
              fullWidth
              autoComplete="off"
              maxLength={PLAN_NUMBER_DIGITS}
            >
              <Label>{t("Number to reach")}</Label>
              <Input variant="secondary" inputMode="numeric" placeholder={showDigits(12)} />
              <FieldMessage />
            </TextField>
            <TextField
              value={unit}
              onChange={setUnit}
              isRequired
              fullWidth
              autoComplete="off"
              maxLength={PLAN_UNIT_MAX}
            >
              <Label>{t("What you count")}</Label>
              <Input variant="secondary" placeholder={t("books")} />
              <FieldMessage />
            </TextField>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            type="date"
            value={startDate}
            onChange={changeStart}
            isRequired
            fullWidth
            validate={checkDate}
          >
            <Label>{t("Start date")}</Label>
            <Input variant="secondary" min={MIN_DATE} max={MAX_DATE} />
            <FieldMessage type="date" min={MIN_DATE} max={MAX_DATE} />
          </TextField>
          {endDate !== null && (
            <TextField
              type="date"
              value={endDate}
              onChange={setEndDate}
              isRequired
              fullWidth
              validate={checkDate}
            >
              <Label>{t("End date")}</Label>
              <Input variant="secondary" min={MIN_DATE} max={MAX_DATE} />
              <FieldMessage type="date" min={MIN_DATE} max={MAX_DATE} />
            </TextField>
          )}
        </div>

        <div>
          <div role="group" aria-label={t("Set the end date")} className="flex flex-wrap gap-2">
            {LENGTHS.map(({ label, getEnd }) => {
              const isChosen = hasStart && endDate === getEnd(startDate);
              return (
                <Button
                  key={label}
                  size="sm"
                  variant={isChosen ? "primary" : "secondary"}
                  aria-pressed={isChosen}
                  isDisabled={!hasStart}
                  onPress={() => setEndDate(getEnd(startDate))}
                >
                  {t(label)}
                </Button>
              );
            })}
          </div>
          <p role="status" className="mt-1 text-xs text-muted">
            {endDate === null && t("This plan has no end date.")}
            {hasStart && endDate === startDate && t("This plan is for one day.")}
          </p>
        </div>

        <TextField value={note} onChange={setNote} fullWidth maxLength={PLAN_NOTE_MAX}>
          <Label>{t("Note (optional)")}</Label>
          <TextArea variant="secondary" rows={3} />
        </TextField>
      </Modal.Body>

      {/* Outside the scrolling part, so it is always seen */}
      {error && (
        <p role="alert" className="pt-3 text-sm text-danger">
          {error}
        </p>
      )}

      <Modal.Footer>
        <Button variant="tertiary" isDisabled={isPending} onPress={onClose}>
          {t("Cancel")}
        </Button>
        <Button type="submit" isPending={isPending}>
          {isPending && <Spinner color="current" size="sm" aria-label={t("Loading")} />}
          {plan ? t("Save") : t("Add plan")}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
