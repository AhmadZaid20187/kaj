"use client";

import { Skeleton } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

export default function ProjectsLoading() {
  const { t } = useLanguage();

  return (
    <div role="status">
      <span className="sr-only">{t("Loading projects")}</span>
      <Skeleton className="h-8 w-40 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-64 max-w-full rounded-lg" />
      <Skeleton className="mt-4 h-10 w-32 rounded-3xl" />
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-16 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
