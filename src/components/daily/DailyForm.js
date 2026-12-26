"use client";

import { useState, useTransition } from "react";
import {
  Button, FieldError, Form, Input, Label, Modal, Spinner, TextArea, TextField, toast,
} from "@heroui/react";
import { createDailyTask, updateDailyTask } from "@/actions/daily";
import { DAILY_NOTE_MAX, DAILY_TITLE_MAX, isValidTime } from "@/lib/daily";

// The inside of the add/edit modal. With a task it edits, without it adds.
export default function DailyForm({ task, onClose }) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [time, setTime] = useState(task?.time ?? "");
  const [note, setNote] = useState(task?.note ?? "");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");

    startTransition(async () => {
      try {
        const input = { title, time: time || null, note };
        const result = task
          ? await updateDailyTask({ id: task.id, ...input })
          : await createDailyTask(input);
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success(task ? "Daily task saved." : "Daily task added.");
        onClose();
      } catch {
        setError("Couldn't reach Kaj. Check your internet and try again.");
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <Modal.Header>
        <Modal.Heading>{task ? "Edit daily task" : "New daily task"}</Modal.Heading>
      </Modal.Header>

      <Modal.Body className="flex flex-col gap-4 p-1">
        <TextField
          value={title}
          onChange={setTitle}
          isRequired
          fullWidth
          autoFocus
          autoComplete="off"
          maxLength={DAILY_TITLE_MAX}
          validate={(value) => (value && !value.trim() ? "Enter a title." : null)}
        >
          <Label>Title</Label>
          <Input variant="secondary" />
          <FieldError />
        </TextField>

        <TextField
          type="time"
          value={time}
          onChange={setTime}
          fullWidth
          validate={(value) => (value && !isValidTime(value) ? "Choose a valid time." : null)}
        >
          <Label>Time (optional)</Label>
          <Input variant="secondary" />
          <FieldError />
        </TextField>

        <TextField value={note} onChange={setNote} fullWidth maxLength={DAILY_NOTE_MAX}>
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
          {task ? "Save" : "Add daily task"}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
