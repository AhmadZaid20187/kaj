import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, Circle } from "lucide-react";
import ProjectName from "@/components/projects/ProjectName";
import TimeManager from "@/components/report/TimeManager";
import ArrowLink from "@/components/ui/ArrowLink";
import { MIN_DATE, addDays, formatDate, getDhakaToday, readDay } from "@/lib/dates";
import { getLanguage, getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { getDayReport } from "@/queries/report";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Report") };
}

const getHref = (day) => `/dashboard/report?day=${day}`;

// A heading with a white box under it. children is the list in it, or emptyText.
function ReadOnlyList({ title, emptyText, children }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-3 rounded-2xl bg-surface p-4">
        {children.length > 0 ? (
          <ul className="flex flex-col gap-3">{children}</ul>
        ) : (
          <p className="py-4 text-center text-sm text-muted">{emptyText}</p>
        )}
      </div>
    </section>
  );
}

export default async function ReportPage({ searchParams }) {
  await requireUser();
  const language = await getLanguage();
  const t = await getT();
  const today = getDhakaToday();
  const day = readDay(await searchParams, today);
  const isToday = day === today;
  const { entries, finishedTasks, dailyTasks, projects } = await getDayReport(day);
  const doneCount = dailyTasks.filter(({ isDone }) => isDone).length;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight">{t("Report")}</h1>
      <p className="mt-1 text-muted">{t("What you did in one day.")}</p>

      <nav aria-label={t("Day")} className="-ms-2.5 mt-4 flex flex-wrap items-center gap-x-1">
        <ArrowLink
          href={getHref(day > MIN_DATE ? addDays(day, -1) : day)}
          label={t("Day before")}
          isDisabled={day <= MIN_DATE}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </ArrowLink>
        <p aria-live="polite" className="min-w-32 text-center font-medium">
          {formatDate(day, language)}
        </p>
        <ArrowLink
          href={getHref(isToday ? day : addDays(day, 1))}
          label={t("Day after")}
          isDisabled={isToday}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </ArrowLink>
        {isToday ? (
          <span className="ms-2 text-sm text-muted">{t("Today")}</span>
        ) : (
          <Link
            href="/dashboard/report"
            className="ms-2 py-2.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            {t("Back to today")}
          </Link>
        )}
      </nav>

      <TimeManager key={day} entries={entries} date={day} projects={projects} />

      <ReadOnlyList title={t("Finished tasks")} emptyText={t("No tasks finished on this day.")}>
        {finishedTasks.map(({ id, title, project }) => (
          <li key={id} className="flex gap-2.5">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-green-700" />
            <div className="min-w-0">
              <p className="wrap-anywhere">{title}</p>
              {project && (
                <p className="mt-1 text-sm text-muted">
                  <ProjectName project={project} />
                </p>
              )}
            </div>
          </li>
        ))}
      </ReadOnlyList>

      <ReadOnlyList
        title={
          dailyTasks.length > 0
            ? t("Daily tasks, {done} of {count} done", { done: doneCount, count: dailyTasks.length })
            : t("Daily tasks")
        }
        emptyText={
          isToday ? t("You have no daily tasks yet.") : t("There were no daily tasks on this day.")
        }
      >
        {dailyTasks.map(({ id, title, isDone }) => {
          const Icon = isDone ? Check : Circle;
          return (
            <li key={id} className="flex gap-2.5">
              <Icon
                aria-hidden="true"
                className={`mt-1 size-4 shrink-0 ${isDone ? "text-green-700" : "text-muted"}`}
              />
              <p className={`min-w-0 wrap-anywhere ${isDone ? "" : "text-muted"}`}>
                {title} <span className="sr-only">({isDone ? t("Done") : t("Not done")})</span>
              </p>
            </li>
          );
        })}
      </ReadOnlyList>
    </div>
  );
}
