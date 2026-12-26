import Link from "next/link";
import DailySummary from "@/components/daily/DailySummary";
import FinishedChart from "@/components/overview/FinishedChart";
import SummaryCards from "@/components/overview/SummaryCards";
import PlanCard from "@/components/plans/PlanCard";
import TaskItem from "@/components/tasks/TaskItem";
import { requireUser } from "@/lib/session";
import { getDailyOverview } from "@/queries/daily";
import { getOverview } from "@/queries/overview";

export const metadata = { title: "Overview" };

// link is { href, text }, or nothing
function Section({ title, link, children }) {
  return (
    <section className="mt-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        {link && (
          <Link
            href={link.href}
            className="-my-2.5 shrink-0 rounded-lg py-2.5 text-sm font-medium text-accent hover:underline"
          >
            {link.text}
          </Link>
        )}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

// A white box with a short text and maybe a link, for a part that has nothing to show
function EmptyBox({ text, link }) {
  return (
    <div className="rounded-2xl bg-surface px-6 py-8 text-center text-sm text-muted">
      <p>{text}</p>
      {link && (
        <Link href={link.href} className="button button--primary mt-4">
          {link.text}
        </Link>
      )}
    </div>
  );
}

export default async function OverviewPage() {
  const user = await requireUser();
  const [overview, daily] = await Promise.all([getOverview(), getDailyOverview()]);
  const { today, hasTasks, hasPlans, lateCount, todayCount, dueTasks, days, activePlans } = overview;
  const dueCount = lateCount + todayCount;

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight wrap-anywhere">Hello, {user.name}</h1>
      <p className="mt-1 text-muted">Your tasks and plans at a glance.</p>

      <SummaryCards {...overview} />

      <Section title="Daily tasks" link={{ href: "/dashboard/daily", text: "Open Daily" }}>
        {daily.count > 0 ? (
          <DailySummary {...daily} />
        ) : (
          <EmptyBox
            text="You have no daily tasks yet."
            link={{ href: "/dashboard/daily", text: "Add your first daily task" }}
          />
        )}
      </Section>

      {/* The Tasks page starts with the late tasks and then today's */}
      <Section
        title="Today and late"
        link={
          dueCount > dueTasks.length && { href: "/dashboard/tasks", text: `See all ${dueCount}` }
        }
      >
        {dueTasks.length > 0 && (
          <ul className="flex flex-col gap-3">
            {dueTasks.map((task) => (
              <TaskItem key={task.id} task={task} today={today} />
            ))}
          </ul>
        )}
        {dueTasks.length === 0 && hasTasks && <EmptyBox text="Nothing is due today." />}
        {!hasTasks && (
          <EmptyBox
            text="You have no tasks yet."
            link={{ href: "/dashboard/tasks", text: "Add your first task" }}
          />
        )}
      </Section>

      <Section title="Finished tasks, last 14 days">
        <div className="rounded-2xl bg-surface p-4 sm:p-5">
          <FinishedChart days={days} />
        </div>
      </Section>

      <Section
        title="Active plans"
        link={hasPlans && { href: "/dashboard/plans", text: "See all plans" }}
      >
        {activePlans.length > 0 && (
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {activePlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} heading="h3" />
            ))}
          </ul>
        )}
        {activePlans.length === 0 && hasPlans && <EmptyBox text="No plans are active today." />}
        {!hasPlans && (
          <EmptyBox
            text="You have no plans yet."
            link={{ href: "/dashboard/plans", text: "Add your first plan" }}
          />
        )}
      </Section>
    </>
  );
}
