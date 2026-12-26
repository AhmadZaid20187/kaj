"use client";

import { useState, useTransition } from "react";
import { Button, Form, Input, Label, Modal, Spinner, TextField, toast } from "@heroui/react";
import { createProject, updateProject } from "@/actions/projects";
import { useLanguage } from "@/components/language/LanguageProvider";
import ProjectIcon from "@/components/projects/ProjectIcon";
import FieldMessage from "@/components/ui/FieldMessage";
import { PROJECT_COLORS, PROJECT_ICONS, PROJECT_NAME_MAX } from "@/lib/projects";

// The inside of the add/edit modal. With a project it edits, without it adds.
export default function ProjectForm({ project, onClose }) {
  const { t } = useLanguage();
  const [name, setName] = useState(project?.name ?? "");
  const [icon, setIcon] = useState(project?.icon ?? "other");
  const [color, setColor] = useState(project?.color ?? "blue");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");

    startTransition(async () => {
      try {
        const result = project
          ? await updateProject({ id: project.id, name, icon, color })
          : await createProject({ name, icon, color });
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success(project ? t("Project saved.") : t("Project added."));
        onClose();
      } catch {
        setError(t("Couldn't reach Kaj. Check your internet and try again."));
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <Modal.Header>
        <Modal.Heading>{project ? t("Edit project") : t("New project")}</Modal.Heading>
      </Modal.Header>

      <Modal.Body className="flex flex-col gap-5 p-1">
        <TextField
          value={name}
          onChange={(value) => {
            setName(value);
            setError("");
          }}
          isRequired
          fullWidth
          autoFocus
          autoComplete="off"
          maxLength={PROJECT_NAME_MAX}
          validate={(value) => (value && !value.trim() ? t("Enter a name.") : null)}
        >
          <Label>{t("Name")}</Label>
          <Input variant="secondary" />
          <FieldMessage />
        </TextField>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">{t("Icon")}</legend>
          <div className="grid grid-cols-6 gap-2">
            {PROJECT_ICONS.map((option) => (
              <label
                key={option}
                title={t(option)}
                className="flex cursor-pointer justify-center rounded-xl p-0.5 ring-focus has-checked:ring-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
              >
                <input
                  type="radio"
                  name="icon"
                  value={option}
                  aria-label={t(option)}
                  checked={icon === option}
                  onChange={() => setIcon(option)}
                  className="sr-only"
                />
                <ProjectIcon icon={option} color={icon === option ? color : "gray"} />
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">{t("Color")}</legend>
          <div className="flex flex-wrap gap-3">
            {Object.entries(PROJECT_COLORS).map(([option, hex]) => (
              <label
                key={option}
                title={t(option)}
                className="size-10 cursor-pointer sm:size-8 rounded-full ring-focus ring-offset-2 ring-offset-overlay has-checked:ring-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-focus"
                style={{ backgroundColor: hex }}
              >
                <input
                  type="radio"
                  name="color"
                  value={option}
                  aria-label={t(option)}
                  checked={color === option}
                  onChange={() => setColor(option)}
                  className="sr-only"
                />
              </label>
            ))}
          </div>
        </fieldset>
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
          {project ? t("Save") : t("Add project")}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
