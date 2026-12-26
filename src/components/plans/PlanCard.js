import Link from "next/link";
import PlanProgress from "@/components/plans/PlanProgress";
import { formatDate } from "@/lib/dates";

// A plan in a list, with a link to its own page. children are the buttons, if any.
export default function PlanCard({ plan, heading: Heading = "h2", children }) {
  return (
    <li className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl bg-surface p-4">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <Heading className="font-medium wrap-anywhere">
            <Link
              href={`/dashboard/plans/${plan.id}`}
              className="-my-2 inline-block rounded-lg py-2 underline-offset-4 hover:underline"
            >
              {plan.title}
            </Link>
          </Heading>
          <p className="text-sm text-muted">
            {formatDate(plan.startDate)} to {formatDate(plan.endDate)}
          </p>
        </div>
        {children && <div className="flex">{children}</div>}
      </div>
      <PlanProgress plan={plan} />
    </li>
  );
}
