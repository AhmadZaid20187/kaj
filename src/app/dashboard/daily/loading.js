"use client";

import { Skeleton } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

export default function DailyLoading() {
  const { t } = useLanguage();

  return (
    <div
      role="status"
      className="mx-auto grid max-w-2xl gap-10 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8"
    >
      <div>
        <span className="sr-only">{t("Loading daily tasks")}</span>
        <Skeleton className="h-9 w-44 rounded-lg" />
        <Skeleton className="mt-3 h-5 w-24 rounded-lg" />
        <Skeleton className="mt-2 h-0.5" />
        <div className="mt-6 flex flex-col">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex h-11 items-center">
              <Skeleton className="ms-3 h-4 w-14 rounded-md" />
              <Skeleton className="ms-6 size-5 rounded-md" />
              <Skeleton className="ms-3 h-4 w-40 rounded-md" />
            </div>
          ))}
        </div>
      </div>
      <Skeleton className="h-96 rounded-2xl" />
    </div>
  );
}
