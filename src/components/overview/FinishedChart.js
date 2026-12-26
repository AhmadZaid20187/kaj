"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatDate, formatShortDate } from "@/lib/dates";
import { formatNumber } from "@/lib/i18n";

const TICK = { fill: "var(--muted)", fontSize: 12 };

const formatCount = (count, t) => (count === 1 ? t("1 task") : t("{count} tasks", { count }));

function DayTooltip({ active, payload }) {
  const { language, t } = useLanguage();
  if (!active || !payload?.length) return null;
  const { date, count } = payload[0].payload;
  return (
    <div className="w-max rounded-xl border bg-overlay px-3 py-2 text-sm">
      <p className="text-muted">{formatDate(date, language)}</p>
      <p className="font-medium">{formatCount(count, t)}</p>
    </div>
  );
}

// days: [{ date, count }], one for each day
export default function FinishedChart({ days }) {
  const { language, t } = useLanguage();
  if (days.every(({ count }) => count === 0)) {
    return (
      <p className="flex min-h-40 items-center justify-center text-center text-sm text-muted">
        {t("No finished tasks in these 14 days. Tick a task and it will show here.")}
      </p>
    );
  }

  return (
    <>
      <div className="h-56">
        <ResponsiveContainer>
          <BarChart
            data={days}
            margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
            title={t("Finished tasks by day")}
          >
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => formatShortDate(date, language)}
              tick={TICK}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
              interval="preserveStartEnd"
              minTickGap={12}
            />
            <YAxis
              allowDecimals={false}
              tickFormatter={(count) => formatNumber(count, language)}
              tick={TICK}
              tickLine={false}
              axisLine={false}
              width="auto"
            />
            <Tooltip content={<DayTooltip />} cursor={{ fill: "var(--muted)", fillOpacity: 0.1, stroke: "none" }} />
            <Bar dataKey="count" fill="var(--accent)" radius={[4, 4, 0, 0]} maxBarSize={16} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* The same numbers for screen readers */}
      <div className="sr-only">
        <table>
          <caption>{t("Finished tasks by day")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("Date")}</th>
              <th scope="col">{t("Finished tasks")}</th>
            </tr>
          </thead>
          <tbody>
            {days.map(({ date, count }) => (
              <tr key={date}>
                <th scope="row">{formatDate(date, language)}</th>
                <td>{formatNumber(count, language)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
