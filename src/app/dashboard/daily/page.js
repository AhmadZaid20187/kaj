import DailyManager from "@/components/daily/DailyManager";
import { formatDate, getDhakaToday } from "@/lib/dates";
import { requireUser } from "@/lib/session";
import { getDailyTasks } from "@/queries/daily";

export const metadata = { title: "Daily" };

export default async function DailyPage() {
  await requireUser();
  const date = getDhakaToday();
  const tasks = await getDailyTasks(date);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-title text-3xl">{formatDate(date)}</h1>
      <DailyManager tasks={tasks} date={date} />
    </div>
  );
}
