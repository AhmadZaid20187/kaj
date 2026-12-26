import ProjectsManager from "@/components/projects/ProjectsManager";
import { requireUser } from "@/lib/session";
import { getProjects } from "@/queries/projects";

export const metadata = { title: "Projects" };

export default async function ProjectsPage() {
  await requireUser();
  const projects = await getProjects();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-1 text-muted">Groups for your tasks.</p>
      <ProjectsManager projects={projects} />
    </>
  );
}
