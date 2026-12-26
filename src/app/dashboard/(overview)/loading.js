"use client";

import { Skeleton } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

// This page is in the (overview) folder so the other dashboard pages don't use this
// loading screen. The folder name is not part of the address.
export default function OverviewLoading() {
  const { t } = useLanguage();

  return (
    <div role="status">
      <span className="sr-only">{t("Loading overview")}</span>
      <Skeleton className="h-8 w-48 max-w-full rounded-lg" />
      <Skeleton className="mt-2 h-5 w-64 max-w-full rounded-lg" />
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-28 rounded-2xl" />
        ))}
      </div>
      <Skeleton className="mt-8 h-7 w-32 rounded-lg" />
      <Skeleton className="mt-3 h-24 rounded-2xl" />
      <Skeleton className="mt-8 h-7 w-36 rounded-lg" />
      <div className="mt-3 flex flex-col gap-3">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="h-20 rounded-2xl" />
        ))}
      </div>
      <Skeleton className="mt-8 h-7 w-20 rounded-lg" />
      <div className="mt-3 flex flex-col gap-3">
        {Array.from({ length: 2 }, (_, index) => (
          <Skeleton key={index} className="h-44 rounded-2xl" />
        ))}
      </div>
      <Skeleton className="mt-8 h-7 w-56 max-w-full rounded-lg" />
      <Skeleton className="mt-3 h-64 rounded-2xl" />
    </div>
  );
}
