import EmptyState from "@/components/ui/EmptyState";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Plans" };

export default async function PlansPage() {
  await requireUser();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Plans</h1>
      <p className="mt-1 text-muted">Your goals for the next months.</p>
      <EmptyState title="No plans yet" text="Your plans and their goals will be here." />
    </>
  );
}
