import Link from "next/link";
import { formatNumber } from "@/lib/i18n";
import { getLanguage, getT } from "@/lib/language";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Page not found") };
}

export default async function NotFound() {
  const t = await getT();

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16 text-center">
      <div>
        <p className="font-medium text-muted">{formatNumber(404, await getLanguage())}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">{t("Page not found")}</h1>
        <p className="mt-2 text-muted">{t("This page doesn't exist, or it was moved.")}</p>
        <Link href="/" className="button button--primary mt-6">
          {t("Go to home page")}
        </Link>
      </div>
    </main>
  );
}
