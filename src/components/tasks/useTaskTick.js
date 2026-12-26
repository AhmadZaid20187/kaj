"use client";

import { useTransition } from "react";
import { toast } from "@heroui/react";
import { setTaskStatus } from "@/actions/tasks";
import { useLanguage } from "@/components/language/LanguageProvider";

// Saves the tick of a task. Returns { isTicked, isSaving, handleTick } for TickBox.
export default function useTaskTick({ id, status }) {
  const { t } = useLanguage();
  const [isSaving, startTransition] = useTransition();
  const isDone = status === "done";
  const isTicked = isSaving ? !isDone : isDone; // the new state shows while it is saving

  function handleTick(willBeDone) {
    startTransition(async () => {
      try {
        const result = await setTaskStatus({ id, status: willBeDone ? "done" : "todo" });
        if (result?.error) {
          toast.danger(result.error);
          return;
        }
        toast.success(willBeDone ? t("Task done.") : t("Task opened again."));
      } catch {
        toast.danger(t("Couldn't reach Kaj. Check your internet and try again."));
      }
    });
  }

  return { isTicked, isSaving, handleTick };
}
