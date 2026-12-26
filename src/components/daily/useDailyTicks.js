"use client";

import { startTransition, useOptimistic } from "react";
import { toast } from "@heroui/react";
import { setDailyTaskDone } from "@/actions/daily";
import { formatShortDate } from "@/lib/dates";

// Saves the ticks for one day ("YYYY-MM-DD"). Returns the tasks to show and
// onTick(id, isDone) for DailyItem.
export default function useDailyTicks(tasks, date) {
  // While a tick is saving, the list shows the new state. After that React goes back
  // to the saved tasks, so a tick that failed is undone by itself.
  const [shownTasks, showTick] = useOptimistic(tasks, (current, { id, isDone }) =>
    current.map((task) => (task.id === id ? { ...task, isDone, isSaving: true } : task)),
  );

  function handleTick(id, isDone) {
    startTransition(async () => {
      showTick({ id, isDone });
      try {
        const result = await setDailyTaskDone({ id, date, isDone });
        if (result?.error) {
          toast.danger(result.error);
          return;
        }
        // With the day, because it isn't always today
        toast.success(`${isDone ? "Done" : "Not done"} for ${formatShortDate(date)}.`);
      } catch {
        toast.danger("Couldn't reach Kaj. Check your internet and try again.");
      }
    });
  }

  return [shownTasks, handleTick];
}
