"use client";

import { Skeleton } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

export default function TasksLoading() {
  const { t } = useLanguage();

  return (
    <div role="status">
      <span className="sr-only">{t("Loading tasks")}</span>
      <Skeleton className="h-8 w-32 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-64 max-w-full rounded-lg" />
      <Skeleton className="mt-4 h-10 w-28 rounded-3xl" />
      <Skeleton className="mt-6 h-52 rounded-2xl lg:h-16" />
      <Skeleton className="mt-8 h-7 w-24 rounded-lg" />
      <div className="mt-3 flex flex-col gap-3">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-20 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
