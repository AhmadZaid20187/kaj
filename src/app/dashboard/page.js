import EmptyState from "@/components/ui/EmptyState";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Overview" };

export default async function OverviewPage() {
  await requireUser();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
      <p className="mt-1 text-muted">Your tasks and plans at a glance.</p>
      <EmptyState title="Nothing to show yet" text="A summary of your tasks and plans will be here." />
    </>
  );
}
