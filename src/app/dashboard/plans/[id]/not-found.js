import Link from "next/link";

export default function PlanNotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Plan not found</h1>
      <p className="mt-2 text-muted">This plan doesn&apos;t exist, or it was deleted.</p>
      <Link href="/dashboard/plans" className="button button--primary mt-6">
        All plans
      </Link>
    </div>
  );
}
