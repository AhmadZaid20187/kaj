import PlansManager from "@/components/plans/PlansManager";
import { getDhakaToday } from "@/lib/dates";
import { getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { getPlans } from "@/queries/plans";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Plans") };
}

export default async function PlansPage() {
  await requireUser();
  const t = await getT();
  const plans = await getPlans();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{t("Plans")}</h1>
      <p className="mt-1 text-muted">{t("Your goals for the next months.")}</p>
      <PlansManager plans={plans} today={getDhakaToday()} />
    </>
  );
}
