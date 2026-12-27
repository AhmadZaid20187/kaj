"use client";

import { useRef, useState, useTransition } from "react";
import { Button, Form, Input, Label, Modal, Spinner, TextField, toast } from "@heroui/react";
import { createTimeEntry, updateTimeEntry } from "@/actions/time";
import { useLanguage } from "@/components/language/LanguageProvider";
import FieldMessage from "@/components/ui/FieldMessage";
import SelectField from "@/components/ui/SelectField";
import { toBanglaDigits, toEnglishDigits } from "@/lib/i18n";
import { toOptions } from "@/lib/tasks";
import { TIME_KINDS, TIME_TITLE_MAX, formatMinutes } from "@/lib/time";

const NO_PROJECT = "none"; // a list choice needs an id, so null can't be used
const QUICK_MINUTES = [15, 30, 60, 120];

// "২" or "2" -> 2, and an empty box is 0. Other text is NaN.
function toNumber(text) {
  const digits = toEnglishDigits(text).trim();
  return /^\d*$/.test(digits) ? Number(digits) : NaN;
}

// The inside of the add/edit modal. With an entry it edits, without it adds to this day.
export default function TimeForm({ entry, date, projects, onClose }) {
  const { language, t } = useLanguage();
  // The boxes start with the digits of the language. People can type both.
  const showDigits = (number) => (language === "bn" ? toBanglaDigits(number) : String(number));
  const [title, setTitle] = useState(entry?.title ?? "");
  const [hours, setHours] = useState(entry ? showDigits(Math.floor(entry.minutes / 60)) : "");
  const [minutes, setMinutes] = useState(entry ? showDigits(entry.minutes % 60) : "");
  const [kind, setKind] = useState(entry?.kind ?? "useful");
  const [projectId, setProjectId] = useState(entry?.project?.id ?? NO_PROJECT);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  // Also true while the form closes, so a second quick click can't save it twice
  const isSent = useRef(false);

  const allMinutes = toNumber(hours) * 60 + toNumber(minutes);
  const checkNumber = (value) => (Number.isNaN(toNumber(value)) ? t("Enter a whole number.") : null);
  const projectOptions = [
    { id: NO_PROJECT, label: t("No project") },
    ...projects.map(({ id, name }) => ({ id, label: name })),
  ];

  function setTime(newMinutes) {
    setHours(showDigits(Math.floor(newMinutes / 60)));
    setMinutes(showDigits(newMinutes % 60));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isSent.current) return;
    isSent.current = true;
    setError("");

    startTransition(async () => {
      try {
        const input = {
          title,
          minutes: allMinutes,
          kind,
          projectId: kind === "useful" && projectId !== NO_PROJECT ? projectId : null,
        };
        const result = entry
          ? await updateTimeEntry({ id: entry.id, ...input })
          : await createTimeEntry({ date, ...input });
        if (result?.error) {
          isSent.current = false;
          setError(result.error);
          return;
        }
        toast.success(entry ? t("Time saved.") : t("Time added."));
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
        <Modal.Heading>{entry ? t("Edit time") : t("New time")}</Modal.Heading>
      </Modal.Header>

      <Modal.Body className="flex flex-col gap-4 p-1">
        <TextField
          value={title}
          onChange={setTitle}
          isRequired
          fullWidth
          autoFocus
          autoComplete="off"
          maxLength={TIME_TITLE_MAX}
          validate={(value) => (value && !value.trim() ? t("Enter what you did.") : null)}
        >
          <Label>{t("What did you do?")}</Label>
          <Input variant="secondary" />
          <FieldMessage />
        </TextField>

        <div>
          <div className="grid grid-cols-2 gap-4">
            <TextField
              value={hours}
              onChange={setHours}
              fullWidth
              autoComplete="off"
              maxLength={2}
              validate={checkNumber}
            >
              <Label>{t("Hours")}</Label>
              <Input variant="secondary" inputMode="numeric" placeholder={showDigits(0)} />
              <FieldMessage />
            </TextField>
            <TextField
              value={minutes}
              onChange={setMinutes}
              fullWidth
              autoComplete="off"
              maxLength={4}
              validate={checkNumber}
            >
              <Label>{t("Minutes")}</Label>
              <Input variant="secondary" inputMode="numeric" placeholder={showDigits(0)} />
              <FieldMessage />
            </TextField>
          </div>
          <div role="group" aria-label={t("Set the time")} className="mt-3 flex flex-wrap gap-2">
            {QUICK_MINUTES.map((quickMinutes) => {
              const isChosen = allMinutes === quickMinutes;
              return (
                <Button
                  key={quickMinutes}
                  size="sm"
                  variant={isChosen ? "primary" : "secondary"}
                  aria-pressed={isChosen}
                  onPress={() => setTime(quickMinutes)}
                >
                  {formatMinutes(quickMinutes, t)}
                </Button>
              );
            })}
          </div>
        </div>

        <SelectField
          label={t("Type of time")}
          value={kind}
          onChange={setKind}
          options={toOptions(TIME_KINDS, t)}
        />

        {kind === "useful" && (
          <SelectField
            label={t("Project")}
            value={projectId}
            onChange={setProjectId}
            options={projectOptions}
          />
        )}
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
          {entry ? t("Save") : t("Add time")}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
