import DailyManager from "@/components/daily/DailyManager";
import { getDhakaToday } from "@/lib/dates";
import { getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { getDailyTasks } from "@/queries/daily";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Daily") };
}

export default async function DailyPage() {
  await requireUser();
  const t = await getT();
  const date = getDhakaToday();
  const tasks = await getDailyTasks(date);

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{t("Daily")}</h1>
      <p className="mt-1 text-muted">{t("What you do every day.")}</p>
      <DailyManager tasks={tasks} date={date} />
    </>
  );
}
