"use client";

import { useState, useTransition } from "react";
import {
  Button, FieldError, Form, Input, Label, Modal, Spinner, TextArea, TextField, toast,
} from "@heroui/react";
import { createPlan, updatePlan } from "@/actions/plans";
import SelectField from "@/components/ui/SelectField";
import { MAX_DATE, MIN_DATE, isValidDate } from "@/lib/dates";
import {
  PLAN_KINDS, PLAN_NOTE_MAX, PLAN_NUMBER_DIGITS, PLAN_TITLE_MAX, PLAN_UNIT_MAX, getPlanEnd,
} from "@/lib/plans";

const KIND_OPTIONS = Object.entries(PLAN_KINDS).map(([id, label]) => ({ id, label }));

const LENGTHS = [
  { months: 1, label: "1 month" },
  { months: 3, label: "3 months" },
  { months: 6, label: "6 months" },
  { months: 12, label: "1 year" },
];

const checkDate = (value) => (value && !isValidDate(value) ? "Choose a valid date." : null);

// The inside of the add/edit modal. With a plan it edits, without it adds.
export default function PlanForm({ plan, today, onClose }) {
  const [title, setTitle] = useState(plan?.title ?? "");
  const [kind, setKind] = useState(plan?.kind ?? "tasks");
  const [target, setTarget] = useState(plan?.kind === "number" ? String(plan.target) : "");
  const [unit, setUnit] = useState(plan?.unit ?? "");
  const [startDate, setStartDate] = useState(plan?.startDate ?? today);
  const [endDate, setEndDate] = useState(plan?.endDate ?? getPlanEnd(today, 1));
  const [note, setNote] = useState(plan?.note ?? "");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");

    startTransition(async () => {
      try {
        const input = { title, kind, target, unit, startDate, endDate, note };
        const result = plan ? await updatePlan({ id: plan.id, ...input }) : await createPlan(input);
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success(plan ? "Plan saved." : "Plan added.");
        onClose();
      } catch {
        setError("Couldn't reach Kaj. Check your internet and try again.");
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <Modal.Header>
        <Modal.Heading>{plan ? "Edit plan" : "New plan"}</Modal.Heading>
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
          validate={(value) => (value && !value.trim() ? "Enter a goal." : null)}
        >
          <Label>Goal</Label>
          <Input variant="secondary" placeholder="Read 12 books" />
          <FieldError />
        </TextField>

        {!plan && (
          <div>
            <SelectField
              label="Count progress by"
              value={kind}
              onChange={setKind}
              options={KIND_OPTIONS}
            />
            <p className="mt-1 text-xs text-muted">
              {kind === "tasks"
                ? "Link tasks to this plan. Each one you finish counts."
                : "Add amounts, such as 3 books, until you reach your number."}{" "}
              You can&apos;t change this later.
            </p>
          </div>
        )}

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
              <Label>Number to reach</Label>
              <Input variant="secondary" inputMode="numeric" placeholder="12" />
              <FieldError />
            </TextField>
            <TextField
              value={unit}
              onChange={setUnit}
              isRequired
              fullWidth
              autoComplete="off"
              maxLength={PLAN_UNIT_MAX}
            >
              <Label>What you count</Label>
              <Input variant="secondary" placeholder="books" />
              <FieldError />
            </TextField>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            type="date"
            value={startDate}
            onChange={setStartDate}
            isRequired
            fullWidth
            validate={checkDate}
          >
            <Label>Start date</Label>
            <Input variant="secondary" min={MIN_DATE} max={MAX_DATE} />
            <FieldError />
          </TextField>
          <TextField
            type="date"
            value={endDate}
            onChange={setEndDate}
            isRequired
            fullWidth
            validate={checkDate}
          >
            <Label>End date</Label>
            <Input variant="secondary" min={MIN_DATE} max={MAX_DATE} />
            <FieldError />
          </TextField>
        </div>

        <div role="group" aria-label="Set the end date" className="flex flex-wrap gap-2">
          {LENGTHS.map(({ months, label }) => (
            <Button
              key={months}
              size="sm"
              variant="secondary"
              isDisabled={!isValidDate(startDate)}
              onPress={() => setEndDate(getPlanEnd(startDate, months))}
            >
              {label}
            </Button>
          ))}
        </div>

        <TextField value={note} onChange={setNote} fullWidth maxLength={PLAN_NOTE_MAX}>
          <Label>Note (optional)</Label>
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
          Cancel
        </Button>
        <Button type="submit" isPending={isPending}>
          {isPending && <Spinner color="current" size="sm" />}
          {plan ? "Save" : "Add plan"}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
