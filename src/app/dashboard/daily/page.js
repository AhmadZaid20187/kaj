import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DailyCalendar from "@/components/daily/DailyCalendar";
import DailyManager from "@/components/daily/DailyManager";
import { readDailyAddress } from "@/lib/daily";
import { addDays, formatDate, getDhakaToday } from "@/lib/dates";
import { getLanguage, getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { getDailyMonth, getDailyTasks } from "@/queries/daily";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Daily") };
}

export default async function DailyPage({ searchParams }) {
  await requireUser();
  const language = await getLanguage();
  const t = await getT();
  const today = getDhakaToday();
  const { day, month } = readDailyAddress(await searchParams, today);
  const [tasks, { days, firstMonth }] = await Promise.all([getDailyTasks(day), getDailyMonth(month)]);
  const isToday = day === today;

  return (
    <div className="mx-auto grid max-w-2xl gap-10 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
      <div className="min-w-0">
        {!isToday && (
          <Link
            href="/dashboard/daily"
            className="-mt-2.5 inline-flex items-center gap-1.5 py-2.5 text-sm text-muted hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {t("Back to today")}
          </Link>
        )}
        <h1 className="text-3xl font-semibold tracking-tight">{formatDate(day, language)}</h1>
        {/* The key: a tick that is still saving must not show on another day */}
        <DailyManager
          key={day}
          tasks={tasks}
          date={day}
          isToday={isToday}
          canTick={isToday || day === addDays(today, -1)}
        />
      </div>

      <div className="min-w-0">
        <DailyCalendar
          days={days}
          firstMonth={firstMonth}
          month={month}
          selectedDay={day}
          today={today}
        />
      </div>
    </div>
  );
}
