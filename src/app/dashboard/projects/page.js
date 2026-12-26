import ProjectsManager from "@/components/projects/ProjectsManager";
import { getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { getProjects } from "@/queries/projects";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Projects") };
}

export default async function ProjectsPage() {
  await requireUser();
  const t = await getT();
  const projects = await getProjects();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{t("Projects")}</h1>
      <p className="mt-1 text-muted">{t("Groups for your tasks.")}</p>
      <ProjectsManager projects={projects} />
    </>
  );
}
