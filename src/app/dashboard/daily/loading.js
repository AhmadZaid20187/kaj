"use client";

import { Skeleton } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

export default function DailyLoading() {
  const { t } = useLanguage();

  return (
    <div role="status">
      <span className="sr-only">{t("Loading daily tasks")}</span>
      <Skeleton className="h-8 w-24 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-48 max-w-full rounded-lg" />
      <Skeleton className="mt-4 h-10 w-36 rounded-3xl" />
      <Skeleton className="mt-8 h-7 w-32 rounded-lg" />
      <Skeleton className="mt-3 h-8 rounded-lg" />
      <div className="mt-4 flex flex-col gap-3">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-20 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
