import { useLanguage } from "@/components/language/LanguageProvider";
import { KIND_LOOKS } from "@/components/report/time-kinds";
import { TIME_KINDS, formatMinutes } from "@/lib/time";

// A bar with the parts of the day that were useful, rest and wasted, and the total of
// each. entries is [{ kind, minutes }], with at least one.
export default function TimeSummary({ entries }) {
  const { t } = useLanguage();
  const totals = Object.entries(TIME_KINDS).map(([kind, label]) => ({
    kind,
    label,
    ...KIND_LOOKS[kind],
    minutes: entries.reduce((sum, entry) => (entry.kind === kind ? sum + entry.minutes : sum), 0),
  }));

  return (
    <>
      {/* The totals below say the same to screen readers */}
      <div aria-hidden="true" className="flex h-3 gap-0.5 overflow-hidden rounded-full">
        {totals
          .filter(({ minutes }) => minutes > 0)
          .map(({ kind, color, minutes }) => (
            <div
              key={kind}
              className="min-w-1"
              style={{ flexGrow: minutes, flexBasis: 0, backgroundColor: color }}
            />
          ))}
      </div>
      {/* On phones one under the other, because the Bangla words are long */}
      <dl className="mt-3 grid gap-2 sm:grid-cols-3">
        {totals.map(({ kind, label, icon: Icon, color, minutes }) => (
          <div key={kind} className="flex justify-between gap-3 sm:block">
            <dt className="flex items-center gap-1.5 text-sm text-muted">
              <Icon aria-hidden="true" className="size-4 shrink-0" style={{ color }} />
              {t(label)}
            </dt>
            <dd className="font-medium">{formatMinutes(minutes, t)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
