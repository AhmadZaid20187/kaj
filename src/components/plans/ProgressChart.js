"use client";

import {
  CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatDate, formatShortDate } from "@/lib/dates";
import { formatNumber, markText } from "@/lib/i18n";

// Different line styles too, so the lines can be told apart without the colors
const SERIES = [
  { key: "achieved", name: markText("Achieved|chart"), color: "#0369e0" },
  { key: "planned", name: markText("Planned"), color: "#62626b", dash: "6 4" },
];

// A lifetime plan has no planned line
const getSeries = (points) =>
  SERIES.filter(({ key }) => key !== "planned" || points[0].planned !== null);

const TICK = { fill: "var(--muted)", fontSize: 12 };

const toTime = (date) => Date.parse(`${date}T00:00:00Z`);
const toDate = (time) => new Date(time).toISOString().slice(0, 10);
const formatPercent = (percent, language) => `${formatNumber(percent, language)}%`;
// No amount after today
const getPercentText = (percent, language, t) =>
  percent === null ? t("Not yet") : formatPercent(percent, language);

// The first point is the evening before the plan starts, when both lines are at 0%
const getPointName = (point, startDate, language, t) =>
  point.date < startDate ? t("Before the start") : formatDate(point.date, language);

function LineSample({ color, dash }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 8" className="h-2 w-6 shrink-0">
      <line x1="1" y1="4" x2="23" y2="4" stroke={color} strokeWidth="2" strokeDasharray={dash} />
    </svg>
  );
}

function PointTooltip({ active, payload, startDate, series }) {
  const { language, t } = useLanguage();
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="w-max rounded-xl bg-overlay px-3 py-2 text-sm shadow-lg">
      <p className="mb-1 text-muted">{getPointName(point, startDate, language, t)}</p>
      {series.map(({ key, name, color, dash }) => (
        <p key={key} className="flex items-center gap-2">
          <LineSample color={color} dash={dash} />
          {t(name)}
          <span className="ms-auto ps-3 font-medium tabular-nums">
            {getPercentText(point[key], language, t)}
          </span>
        </p>
      ))}
    </div>
  );
}

// points come from getChartPoints() in src/lib/plan-progress.js
export default function ProgressChart({ points, startDate }) {
  const { language, t } = useLanguage();
  const series = getSeries(points);
  // Real times on the axis, so the space between two dates matches the days
  const data = points.map((point) => ({ ...point, time: toTime(point.date) }));
  const lastAchieved = points.findLast(({ achieved }) => achieved !== null);
  const ticks = data.filter(({ date }) => date >= startDate).map(({ time }) => time);

  // A dot only where the achieved line ends
  function renderDot({ key, cx, cy, payload }) {
    if (payload.date !== lastAchieved?.date) return <g key={key} />;
    return (
      <circle
        key={key}
        cx={cx}
        cy={cy}
        r={5}
        fill={SERIES[0].color}
        stroke="var(--surface)"
        strokeWidth={2}
      />
    );
  }

  return (
    <section className="mt-3 min-w-0 rounded-2xl bg-surface p-4 sm:p-5">
      <h2 className="font-medium">{t("Progress over time")}</h2>
      <ul aria-hidden="true" className="mt-2 flex gap-4 text-sm">
        {series.map(({ key, name, color, dash }) => (
          <li key={key} className="flex items-center gap-2">
            <LineSample color={color} dash={dash} />
            {t(name)}
          </li>
        ))}
      </ul>

      <div className="mt-3 h-64">
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
            title={t("Progress over time")}
          >
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="time"
              type="number"
              domain={["dataMin", "dataMax"]}
              ticks={ticks}
              tickFormatter={(time) => formatShortDate(toDate(time), language)}
              tick={TICK}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
              interval="preserveStartEnd"
              minTickGap={16}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={(percent) => formatPercent(percent, language)}
              tick={TICK}
              tickLine={false}
              axisLine={false}
              width="auto"
            />
            <Tooltip
              content={<PointTooltip startDate={startDate} series={series} />}
              cursor={{ stroke: "var(--muted)", strokeOpacity: 0.4 }}
            />
            {/* Achieved is drawn last, so it is on top */}
            {series.toReversed().map(({ key, name, color, dash }) => (
              <Line
                key={key}
                dataKey={key}
                name={t(name)}
                stroke={color}
                strokeWidth={2}
                strokeDasharray={dash}
                dot={key === "achieved" ? renderDot : false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* The same numbers for screen readers */}
      <div className="sr-only">
        <table>
          <caption>{t("Progress over time")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("Date")}</th>
              {series.map(({ key, name }) => (
                <th key={key} scope="col">
                  {t(name)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.date}>
                <th scope="row">{getPointName(point, startDate, language, t)}</th>
                {series.map(({ key }) => (
                  <td key={key}>{getPercentText(point[key], language, t)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
