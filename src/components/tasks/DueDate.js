import { CalendarDays } from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatDate } from "@/lib/dates";

// today is "YYYY-MM-DD" text too, so the dates can be compared as text
export default function DueDate({ dueDate, isDone, today }) {
  const { language, t } = useLanguage();
  const isLate = !isDone && dueDate < today;
  const isToday = !isDone && dueDate === today;

  function getText() {
    if (isToday) return t("Due today");
    const date = formatDate(dueDate, language);
    return isLate ? t("Late, due {date}", { date }) : t("Due {date}", { date });
  }

  return (
    <span className={`inline-flex items-center gap-1 ${isLate ? "font-medium text-danger" : ""}`}>
      <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
      {getText()}
    </span>
  );
}
