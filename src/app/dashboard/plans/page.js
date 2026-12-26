import PlansManager from "@/components/plans/PlansManager";
import { getDhakaToday } from "@/lib/dates";
import { requireUser } from "@/lib/session";
import { getPlans } from "@/queries/plans";

export const metadata = { title: "Plans" };

export default async function PlansPage() {
  await requireUser();
  const plans = await getPlans();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Plans</h1>
      <p className="mt-1 text-muted">Your goals for the next months.</p>
      <PlansManager plans={plans} today={getDhakaToday()} />
    </>
  );
}
