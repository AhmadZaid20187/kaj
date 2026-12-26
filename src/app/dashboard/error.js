"use client";

import { useLanguage } from "@/components/language/LanguageProvider";
import ErrorMessage from "@/components/ui/ErrorMessage";

// For every dashboard page. The sidebar and top bar stay, so the other pages
// can still be opened.
export default function DashboardError({ error, retry }) {
  const { t } = useLanguage();

  return (
    <ErrorMessage error={error} retry={retry} link={{ href: "/dashboard", label: t("Go to overview") }} />
  );
}
