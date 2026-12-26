import DailyManager from "@/components/daily/DailyManager";
import { getDhakaToday } from "@/lib/dates";
import { requireUser } from "@/lib/session";
import { getDailyTasks } from "@/queries/daily";

export const metadata = { title: "Daily" };

export default async function DailyPage() {
  await requireUser();
  const date = getDhakaToday();
  const tasks = await getDailyTasks(date);

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Daily</h1>
      <p className="mt-1 text-muted">What you do every day.</p>
      <DailyManager tasks={tasks} date={date} />
    </>
  );
}
