"use client";

import { Skeleton } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

export default function SettingsLoading() {
  const { t } = useLanguage();

  return (
    <div role="status">
      <span className="sr-only">{t("Loading settings")}</span>
      <Skeleton className="h-8 w-32 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-64 max-w-full rounded-lg" />
      <div className="mt-6 flex max-w-xl flex-col gap-4">
        <Skeleton className="h-52 rounded-2xl" />
        <Skeleton className="h-96 rounded-2xl" />
        <Skeleton className="h-36 rounded-2xl" />
      </div>
    </div>
  );
}
