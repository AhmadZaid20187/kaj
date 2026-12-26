"use client";

import { useState, useTransition } from "react";
import {
  Button, Form, Input, Label, Modal, Spinner, TextArea, TextField, toast,
} from "@heroui/react";
import { createTask, updateTask } from "@/actions/tasks";
import { useLanguage } from "@/components/language/LanguageProvider";
import FieldMessage from "@/components/ui/FieldMessage";
import SelectField from "@/components/ui/SelectField";
import { MAX_DATE, MIN_DATE, isValidDate } from "@/lib/dates";
import {
  TASK_NOTE_MAX, TASK_PRIORITIES, TASK_STATUSES, TASK_TITLE_MAX, toOptions,
} from "@/lib/tasks";

// A list choice needs an id, so null can't be used
const NO_PROJECT = "none";
const NO_PLAN = "none";

// The inside of the add/edit modal. With a task it edits, without it adds. A new
// task starts with newTaskPlanId, if there is one.
export default function TaskForm({ task, projects, plans, newTaskPlanId, onClose }) {
  const { t } = useLanguage();
  const [title, setTitle] = useState(task?.title ?? "");
  const [status, setStatus] = useState(task?.status ?? "todo");
  const [priority, setPriority] = useState(task?.priority ?? "medium");
  const [projectId, setProjectId] = useState(task?.project?.id ?? NO_PROJECT);
  const [planId, setPlanId] = useState((task ? task.plan?.id : newTaskPlanId) ?? NO_PLAN);
  const [dueDate, setDueDate] = useState(task?.dueDate ?? "");
  const [note, setNote] = useState(task?.note ?? "");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const projectOptions = [
    { id: NO_PROJECT, label: t("No project") },
    ...projects.map(({ id, name }) => ({ id, label: name })),
  ];
  const planOptions = [
    { id: NO_PLAN, label: t("No plan") },
    ...plans.map(({ id, title }) => ({ id, label: title })),
  ];

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");

    startTransition(async () => {
      try {
        const input = {
          title,
          status,
          priority,
          projectId: projectId === NO_PROJECT ? null : projectId,
          planId: planId === NO_PLAN ? null : planId,
          dueDate: dueDate || null,
          note,
        };
        const result = task ? await updateTask({ id: task.id, ...input }) : await createTask(input);
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success(task ? t("Task saved.") : t("Task added."));
        onClose();
      } catch {
        setError(t("Couldn't reach Kaj. Check your internet and try again."));
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <Modal.Header>
        <Modal.Heading>{task ? t("Edit task") : t("New task")}</Modal.Heading>
      </Modal.Header>

      <Modal.Body className="flex flex-col gap-4 p-1">
        <TextField
          value={title}
          onChange={setTitle}
          isRequired
          fullWidth
          autoFocus
          autoComplete="off"
          maxLength={TASK_TITLE_MAX}
          validate={(value) => (value && !value.trim() ? t("Enter a title.") : null)}
        >
          <Label>{t("Title")}</Label>
          <Input variant="secondary" />
          <FieldMessage />
        </TextField>

        <div className="grid grid-cols-2 gap-4">
          <SelectField
            label={t("Status")}
            value={status}
            onChange={setStatus}
            options={toOptions(TASK_STATUSES, t)}
          />
          <SelectField
            label={t("Priority")}
            value={priority}
            onChange={setPriority}
            options={toOptions(TASK_PRIORITIES, t)}
          />
        </div>

        <SelectField
          label={t("Project")}
          value={projectId}
          onChange={setProjectId}
          options={projectOptions}
        />

        <SelectField label={t("Plan")} value={planId} onChange={setPlanId} options={planOptions} />

        <TextField
          type="date"
          value={dueDate}
          onChange={setDueDate}
          fullWidth
          validate={(value) => (value && !isValidDate(value) ? t("Choose a valid date.") : null)}
        >
          <Label>{t("Due date (optional)")}</Label>
          <Input variant="secondary" min={MIN_DATE} max={MAX_DATE} />
          <FieldMessage type="date" min={MIN_DATE} max={MAX_DATE} />
        </TextField>

        <TextField value={note} onChange={setNote} fullWidth maxLength={TASK_NOTE_MAX}>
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
          {task ? t("Save") : t("Add task")}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
