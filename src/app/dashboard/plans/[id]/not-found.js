import Link from "next/link";
import { getT } from "@/lib/language";

export default async function PlanNotFound() {
  const t = await getT();

  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">{t("Plan not found")}</h1>
      <p className="mt-2 text-muted">{t("This plan doesn't exist, or it was deleted.")}</p>
      <Link href="/dashboard/plans" className="button button--primary mt-6">
        {t("All plans")}
      </Link>
    </div>
  );
}
