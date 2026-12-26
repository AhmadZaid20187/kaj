import Link from "next/link";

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

function getChangeText(count, countBefore) {
  if (count === countBefore) return "Same as the 7 days before";
  const word = count > countBefore ? "more" : "fewer";
  return `${Math.abs(count - countBefore)} ${word} than the 7 days before`;
}

export default function SummaryCards({
  todayCount, lateCount, doneCount, doneCountBefore, openCount,
}) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      <SummaryCard
        title="Due today"
        value={todayCount}
        text="Not done yet"
        href="/dashboard/tasks?due=today"
      />
      <SummaryCard
        title="Late"
        value={lateCount}
        text="Past the due date"
        href="/dashboard/tasks?due=late"
        isRed={lateCount > 0}
      />
      <SummaryCard
        title="Done in 7 days"
        value={doneCount}
        text={getChangeText(doneCount, doneCountBefore)}
        href="/dashboard/tasks?status=done"
      />
      <SummaryCard
        title="All open"
        value={openCount}
        text="To do and Doing"
        href="/dashboard/tasks"
      />
    </div>
  );
}
