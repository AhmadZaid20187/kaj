import TasksManager from "@/components/tasks/TasksManager";
import { getDhakaToday } from "@/lib/dates";
import { getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { parseDoneLimit, parseFilters } from "@/lib/task-filters";
import { getTaskPlans } from "@/queries/plans";
import { getProjects } from "@/queries/projects";
import { getTasks } from "@/queries/tasks";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Tasks") };
}

export default async function TasksPage({ searchParams }) {
  await requireUser();
  const t = await getT();
  const params = await searchParams;
  const [projects, plans] = await Promise.all([getProjects(), getTaskPlans()]);

  // After the projects, because a project that isn't this user's is ignored
  const filters = parseFilters(params, projects);
  const doneLimit = parseDoneLimit(params);
  const tasks = await getTasks({ filters, doneLimit });

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{t("Tasks")}</h1>
      <p className="mt-1 text-muted">{t("Everything you need to do.")}</p>
      <TasksManager
        {...tasks}
        filters={filters}
        doneLimit={doneLimit}
        projects={projects}
        plans={plans}
        today={getDhakaToday()}
      />
    </>
  );
}
