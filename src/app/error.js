"use client";

import { useLanguage } from "@/components/language/LanguageProvider";
import ErrorMessage from "@/components/ui/ErrorMessage";

// For the home, log in and register pages, and the dashboard's own layout
export default function RootError({ error, retry }) {
  const { t } = useLanguage();

  return (
    <main className="flex flex-1 items-center">
      <ErrorMessage error={error} retry={retry} link={{ href: "/", label: t("Go to home page") }} />
    </main>
  );
}
