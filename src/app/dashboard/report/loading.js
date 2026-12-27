"use client";

import { Skeleton } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

export default function ReportLoading() {
  const { t } = useLanguage();

  return (
    <div role="status" className="mx-auto max-w-2xl">
      <span className="sr-only">{t("Loading report")}</span>
      <Skeleton className="h-8 w-28 rounded-lg" />
      <Skeleton className="mt-2 h-5 w-48 rounded-lg" />
      <Skeleton className="mt-4 h-10 w-56 rounded-3xl" />
      {[56, 32, 40].map((height) => (
        <div key={height}>
          <Skeleton className="mt-8 h-7 w-40 rounded-lg" />
          <Skeleton className="mt-3 rounded-2xl" style={{ height: `${height / 4}rem` }} />
        </div>
      ))}
    </div>
  );
}
