import DailyManager from "@/components/daily/DailyManager";
import { formatDate, getDhakaToday } from "@/lib/dates";
import { getLanguage, getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { getDailyTasks } from "@/queries/daily";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Daily") };
}

export default async function DailyPage() {
  await requireUser();
  const language = await getLanguage();
  const date = getDhakaToday();
  const tasks = await getDailyTasks(date);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-title text-3xl">{formatDate(date, language)}</h1>
      <DailyManager tasks={tasks} date={date} />
    </div>
  );
}
