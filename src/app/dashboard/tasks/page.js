import TasksManager from "@/components/tasks/TasksManager";
import { getDhakaToday } from "@/lib/dates";
import { requireUser } from "@/lib/session";
import { getProjects } from "@/queries/projects";
import { getTasks } from "@/queries/tasks";

export const metadata = { title: "Tasks" };

export default async function TasksPage() {
  await requireUser();
  const [projects, tasks] = await Promise.all([getProjects(), getTasks()]);

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
      <p className="mt-1 text-muted">Everything you need to do.</p>
      <TasksManager {...tasks} projects={projects} today={getDhakaToday()} />
    </>
  );
}
