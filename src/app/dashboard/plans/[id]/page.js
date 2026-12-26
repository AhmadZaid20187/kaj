import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PlanEntries from "@/components/plans/PlanEntries";
import PlanProgress from "@/components/plans/PlanProgress";
import PlanTasks from "@/components/plans/PlanTasks";
import ProgressChart from "@/components/plans/ProgressChart";
import { formatDate, getDhakaToday } from "@/lib/dates";
import { getLanguage, getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { getPlan, getTaskPlans } from "@/queries/plans";
import { getProjects } from "@/queries/projects";
import { getPlanTasks } from "@/queries/tasks";

export async function generateMetadata({ params }) {
  const t = await getT();
  const plan = await getPlan((await params).id);
  return { title: plan?.title ?? t("Plan not found") };
}

async function PlanChecklist({ planId, today }) {
  const [tasks, projects, plans] = await Promise.all([
    getPlanTasks(planId),
    getProjects(),
    getTaskPlans(),
  ]);
  return (
    <PlanTasks planId={planId} tasks={tasks} projects={projects} plans={plans} today={today} />
  );
}

export default async function PlanPage({ params }) {
  await requireUser();
  const plan = await getPlan((await params).id);
  if (!plan) notFound(); // someone else's plan looks the same as a missing one
  const today = getDhakaToday();
  const language = await getLanguage();
  const t = await getT();

  return (
    <>
      <Link
        href="/dashboard/plans"
        className="-mt-2.5 inline-flex items-center gap-1.5 py-2.5 text-sm text-muted hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t("All plans")}
      </Link>
      <h1 className="text-2xl font-semibold tracking-tight wrap-anywhere">{plan.title}</h1>
      <p className="mt-1 text-muted">
        {t("{start} to {end}", {
          start: formatDate(plan.startDate, language),
          end: formatDate(plan.endDate, language),
        })}
      </p>
      {plan.note && <p className="mt-2 whitespace-pre-line wrap-anywhere">{plan.note}</p>}

      <div className="mt-6 rounded-2xl bg-surface p-4 sm:p-5">
        <PlanProgress plan={plan} />
      </div>
      <ProgressChart points={plan.points} startDate={plan.startDate} />

      {plan.kind === "tasks" ? (
        <PlanChecklist planId={plan.id} today={today} />
      ) : (
        <PlanEntries plan={plan} today={today} />
      )}
    </>
  );
}
