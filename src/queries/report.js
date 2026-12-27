import "server-only";
import { requireUser } from "@/lib/session";
import { getTasksCollection } from "@/lib/tasks-db";
import { getTimeEntriesCollection } from "@/lib/time-db";
import { getDailyTasks } from "@/queries/daily";
import { getProjects } from "@/queries/projects";

// Everything the report shows for one day ("YYYY-MM-DD"): the time entries and the
// finished tasks in the order they were added, and the daily tasks. Plain values only,
// so they can be passed to client components.
export async function getDayReport(date) {
  const { id: userId } = await requireUser();
  const [timeEntries, tasks] = await Promise.all([
    getTimeEntriesCollection(),
    getTasksCollection(),
  ]);

  const [entryRows, taskRows, dailyTasks, projects] = await Promise.all([
    timeEntries.find({ userId, date }).sort({ createdAt: 1, _id: 1 }).toArray(),
    tasks
      .find({ userId, status: "done", completedDate: date })
      .sort({ createdAt: 1, _id: 1 })
      .toArray(),
    getDailyTasks(date),
    getProjects(),
  ]);

  const projectById = new Map(projects.map((project) => [project.id, project]));
  const findProject = (projectId) => projectById.get(projectId?.toString()) ?? null;

  return {
    entries: entryRows.map(({ _id, title, minutes, kind, projectId }) => ({
      id: _id.toString(),
      title,
      minutes,
      kind,
      project: findProject(projectId),
    })),
    finishedTasks: taskRows.map(({ _id, title, projectId }) => ({
      id: _id.toString(),
      title,
      project: findProject(projectId),
    })),
    dailyTasks,
    projects,
  };
}
