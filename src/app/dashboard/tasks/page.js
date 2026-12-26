import TasksManager from "@/components/tasks/TasksManager";
import { getDhakaToday } from "@/lib/dates";
import { requireUser } from "@/lib/session";
import { getTaskPlans } from "@/queries/plans";
import { getProjects } from "@/queries/projects";
import { getTasks } from "@/queries/tasks";

export const metadata = { title: "Tasks" };

export default async function TasksPage() {
  await requireUser();
  const [projects, plans, tasks] = await Promise.all([getProjects(), getTaskPlans(), getTasks()]);

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
      <p className="mt-1 text-muted">Everything you need to do.</p>
      <TasksManager {...tasks} projects={projects} plans={plans} today={getDhakaToday()} />
    </>
  );
}
