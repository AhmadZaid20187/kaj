"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { Button, Label, SearchField } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";
import SelectField from "@/components/ui/SelectField";
import {
  DUE_CHOICES, NO_FILTERS, NO_PROJECT, SEARCH_MAX, parseFilters, toQueryString,
} from "@/lib/task-filters";
import { TASK_PRIORITIES, TASK_STATUSES, toOptions } from "@/lib/tasks";

const ALL = "all"; // a list choice can't have an empty id

// filters: what the address says now. onApply(filters) changes the address.
export default function TaskFilters({ filters, projects, isPending, onApply }) {
  const { t } = useLanguage();
  // What the controls show. It is ahead of the address while someone is typing.
  const [draft, setDraft] = useState(filters);
  const [applied, setApplied] = useState(toQueryString(filters));

  // The address changed some other way (Back button, the menu): follow it
  const current = toQueryString(filters);
  const [seen, setSeen] = useState(current);
  if (!isPending && current !== seen) {
    setSeen(current);
    if (current !== applied) {
      setApplied(current);
      setDraft(filters);
    }
  }

  function apply(next) {
    const clean = parseFilters(next, projects);
    const query = toQueryString(clean);
    if (query === applied) return;
    setApplied(query);
    onApply(clean);
  }

  function change(changes) {
    const next = { ...draft, ...changes };
    setDraft(next);
    apply(next);
  }

  // Search when typing stops, not on every letter
  const applySearch = useEffectEvent(() => apply(draft));
  useEffect(() => {
    const timer = setTimeout(() => applySearch(), 400);
    return () => clearTimeout(timer);
  }, [draft.q]);

  const selects = [
    { key: "status", label: t("Status"), options: toOptions(TASK_STATUSES, t) },
    { key: "priority", label: t("Priority"), options: toOptions(TASK_PRIORITIES, t) },
    {
      key: "project",
      label: t("Project"),
      options: [
        { id: NO_PROJECT, label: t("No project") },
        ...projects.map(({ id, name }) => ({ id, label: name })),
      ],
    },
    { key: "due", label: t("Due"), options: toOptions(DUE_CHOICES, t) },
  ];

  return (
    <div className="mt-6 grid grid-cols-2 items-end gap-3 lg:grid-cols-6">
      <SearchField
        value={draft.q}
        onChange={(q) => setDraft({ ...draft, q })}
        maxLength={SEARCH_MAX}
        fullWidth
        className="col-span-2"
      >
        <Label>{t("Search")}</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder={t("Title or note")} />
          <SearchField.ClearButton aria-label={t("Clear search")} />
        </SearchField.Group>
      </SearchField>

      {selects.map(({ key, label, options }) => (
        <div key={key} className="min-w-0">
          <SelectField
            label={label}
            variant="primary"
            value={draft[key] || ALL}
            onChange={(id) => change({ [key]: id === ALL ? "" : id })}
            options={[{ id: ALL, label: t("All") }, ...options]}
          />
        </div>
      ))}

      {current && (
        <Button
          size="sm"
          variant="ghost"
          className="col-span-2 justify-self-start lg:col-span-6"
          onPress={() => change(NO_FILTERS)}
        >
          {t("Clear filters")}
        </Button>
      )}
    </div>
  );
}
