"use client";

import {
  CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { formatDate, formatShortDate } from "@/lib/dates";

// Different line styles too, so the lines can be told apart without the colors
const SERIES = [
  { key: "achieved", name: "Achieved", color: "var(--accent)" },
  { key: "planned", name: "Planned", color: "var(--muted)", dash: "6 4" },
];

const TICK = { fill: "var(--muted)", fontSize: 12 };

const toTime = (date) => Date.parse(`${date}T00:00:00Z`);
const toDate = (time) => new Date(time).toISOString().slice(0, 10);
const formatPercent = (percent) => (percent === null ? "Not yet" : `${percent}%`);

// The first point is the evening before the plan starts, when both lines are at 0%
const getPointName = (point, startDate) =>
  point.date < startDate ? "Before the start" : formatDate(point.date);

function LineSample({ color, dash }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 8" className="h-2 w-6 shrink-0">
      <line x1="1" y1="4" x2="23" y2="4" stroke={color} strokeWidth="2" strokeDasharray={dash} />
    </svg>
  );
}

function PointTooltip({ active, payload, startDate }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="w-max rounded-xl border bg-overlay px-3 py-2 text-sm">
      <p className="mb-1 text-muted">{getPointName(point, startDate)}</p>
      {SERIES.map(({ key, name, color, dash }) => (
        <p key={key} className="flex items-center gap-2">
          <LineSample color={color} dash={dash} />
          {name}
          <span className="ms-auto ps-3 font-medium tabular-nums">{formatPercent(point[key])}</span>
        </p>
      ))}
    </div>
  );
}

// points come from getChartPoints() in src/lib/plan-progress.js
export default function ProgressChart({ points, startDate }) {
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
      <h2 className="font-medium">Progress over time</h2>
      <ul aria-hidden="true" className="mt-2 flex gap-4 text-sm">
        {SERIES.map(({ key, name, color, dash }) => (
          <li key={key} className="flex items-center gap-2">
            <LineSample color={color} dash={dash} />
            {name}
          </li>
        ))}
      </ul>

      <div className="mt-3 h-64">
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
            title="Progress over time"
          >
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="time"
              type="number"
              domain={["dataMin", "dataMax"]}
              ticks={ticks}
              tickFormatter={(time) => formatShortDate(toDate(time))}
              tick={TICK}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
              interval="preserveStartEnd"
              minTickGap={16}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={(percent) => `${percent}%`}
              tick={TICK}
              tickLine={false}
              axisLine={false}
              width="auto"
            />
            <Tooltip
              content={<PointTooltip startDate={startDate} />}
              cursor={{ stroke: "var(--muted)", strokeOpacity: 0.4 }}
            />
            {/* Achieved is drawn last, so it is on top */}
            {SERIES.toReversed().map(({ key, name, color, dash }) => (
              <Line
                key={key}
                dataKey={key}
                name={name}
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
          <caption>Progress over time</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Achieved</th>
              <th scope="col">Planned</th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.date}>
                <th scope="row">{getPointName(point, startDate)}</th>
                <td>{formatPercent(point.achieved)}</td>
                <td>{formatPercent(point.planned)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
