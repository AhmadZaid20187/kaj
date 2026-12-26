import Link from "next/link";
import { formatNumber } from "@/lib/i18n";
import { getLanguage, getT } from "@/lib/language";

function SummaryCard({ title, value, text, href, isRed = false }) {
  return (
    <Link
      href={href}
      className="min-w-0 rounded-2xl bg-surface p-3 transition-colors hover:bg-surface-secondary sm:p-4"
    >
      <h2 className="text-sm text-muted">{title}</h2>
      <p
        className={`mt-1 text-2xl font-semibold tracking-tight tabular-nums ${isRed ? "text-danger" : ""}`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-muted sm:text-sm">{text}</p>
    </Link>
  );
}

function getChangeText(change, t) {
  if (change === 0) return t("Same as the 7 days before");
  return change > 0
    ? t("{count} more than the 7 days before", { count: change })
    : t("{count} fewer than the 7 days before", { count: -change });
}

export default async function SummaryCards({
  todayCount, lateCount, doneCount, doneCountBefore, openCount,
}) {
  const language = await getLanguage();
  const t = await getT();

  return (
    <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      <SummaryCard
        title={t("Due today")}
        value={formatNumber(todayCount, language)}
        text={t("Not done yet")}
        href="/dashboard/tasks?due=today"
      />
      <SummaryCard
        title={t("Late")}
        value={formatNumber(lateCount, language)}
        text={t("Past the due date")}
        href="/dashboard/tasks?due=late"
        isRed={lateCount > 0}
      />
      <SummaryCard
        title={t("Done in 7 days")}
        value={formatNumber(doneCount, language)}
        text={getChangeText(doneCount - doneCountBefore, t)}
        href="/dashboard/tasks?status=done"
      />
      <SummaryCard
        title={t("All open")}
        value={formatNumber(openCount, language)}
        text={t("To do and Doing")}
        href="/dashboard/tasks"
      />
    </div>
  );
}
