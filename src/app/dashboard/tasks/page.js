import EmptyState from "@/components/ui/EmptyState";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Tasks" };

export default async function TasksPage() {
  await requireUser();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
      <p className="mt-1 text-muted">Everything you need to do.</p>
      <EmptyState title="No tasks yet" text="Your tasks will be here." />
    </>
  );
}
