import Link from "next/link";
import { getT } from "@/lib/language";

// At the top of the dashboard, only for demo visitors
export default async function DemoBanner() {
  const t = await getT();

  return (
    <aside
      aria-label={t("Demo")}
      className="flex flex-wrap items-center gap-x-3 border-b bg-accent-soft px-4 py-0.5 text-sm lg:px-8"
    >
      <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
        {t("Demo")}
      </span>
      <p>{t("Sample data, only to look at")}</p>
      <Link href="/register" className="py-2.5 font-medium underline underline-offset-4">
        {t("Sign up")}
      </Link>
    </aside>
  );
}
