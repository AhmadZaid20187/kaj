"use client";

import { Skeleton } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

export default function PlanLoading() {
  const { t } = useLanguage();

  return (
    <div role="status">
      <span className="sr-only">{t("Loading plan")}</span>
      <Skeleton className="h-5 w-24 rounded-lg" />
      <Skeleton className="mt-3 h-8 w-64 max-w-full rounded-lg" />
      <Skeleton className="mt-2 h-5 w-48 rounded-lg" />
      <Skeleton className="mt-6 h-28 rounded-2xl" />
      <Skeleton className="mt-3 h-80 rounded-2xl" />
    </div>
  );
}
