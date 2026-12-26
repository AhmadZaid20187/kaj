import EmptyState from "@/components/ui/EmptyState";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Projects" };

export default async function ProjectsPage() {
  await requireUser();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-1 text-muted">Groups for your tasks.</p>
      <EmptyState title="No projects yet" text="Your projects will be here." />
    </>
  );
}
