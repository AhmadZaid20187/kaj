import { Skeleton } from "@heroui/react";

export default function PlanLoading() {
  return (
    <div role="status">
      <span className="sr-only">Loading plan</span>
      <Skeleton className="h-5 w-24 rounded-lg" />
      <Skeleton className="mt-3 h-8 w-64 max-w-full rounded-lg" />
      <Skeleton className="mt-2 h-5 w-48 rounded-lg" />
      <Skeleton className="mt-6 h-28 rounded-2xl" />
      <Skeleton className="mt-3 h-80 rounded-2xl" />
    </div>
  );
}
