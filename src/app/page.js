import { Suspense } from "react";
import Link from "next/link";
import { Skeleton } from "@heroui/react";
import { ChartColumn, Goal, ListChecks } from "lucide-react";
import TryDemo from "@/components/demo/TryDemo";
import LanguageSwitch from "@/components/language/LanguageSwitch";
import Logo from "@/components/ui/Logo";
import { getDemoLogin, isDemoUser } from "@/lib/demo";
import { markText } from "@/lib/i18n";
import { getT } from "@/lib/language";
import { getSession } from "@/lib/session";

const FEATURES = [
  {
    icon: ListChecks,
    title: markText("Tasks and projects"),
    text: markText("Give each task a due date and priority, group tasks in projects, then search and filter them."),
  },
  {
    icon: Goal,
    title: markText("Plans and goals"),
    text: markText("Set a goal with a start and end date, and see if you are on track or behind."),
  },
  {
    icon: ChartColumn,
    title: markText("Clear charts"),
    text: markText("See the tasks you finished in the last 14 days, and the progress of each plan."),
  },
];

// Demo visitors still get the links to sign up and log in
async function isLoggedIn() {
  const session = await getSession();
  return session !== null && !isDemoUser(session.user);
}

async function HeaderLinks() {
  const t = await getT();
  if (await isLoggedIn()) {
    return (
      <Link href="/dashboard" className="button button--primary">
        {t("Go to dashboard")}
      </Link>
    );
  }
  return (
    <>
      <Link href="/login" className="button button--ghost">
        {t("Log in")}
      </Link>
      {/* On phones there is no room for it here. The same button is just below. */}
      <Link href="/register" className="button button--primary hidden sm:inline-flex">
        {t("Sign up")}
      </Link>
    </>
  );
}

// Checking the session takes a moment, so the rest of the page doesn't wait for it
async function HeroLinks() {
  const t = await getT();
  if (await isLoggedIn()) {
    return (
      <Link href="/dashboard" className="button button--primary button--lg">
        {t("Go to dashboard")}
      </Link>
    );
  }
  return (
    <>
      <Link href="/register" className="button button--primary button--lg">
        {t("Sign up")}
      </Link>
      <Link href="/login" className="button button--tertiary button--lg">
        {t("Log in")}
      </Link>
      {getDemoLogin() && <TryDemo size="lg" />}
    </>
  );
}

export default async function HomePage() {
  const t = await getT();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-8 lg:px-8">
      <header className="flex min-h-10 items-center justify-between gap-3">
        <p className="text-xl font-semibold tracking-tight">
          <Logo />
        </p>
        <div className="flex items-center gap-2 sm:gap-3">
          <nav aria-label={t("Account")} className="flex gap-1 sm:gap-2">
            <Suspense fallback={<Skeleton className="h-10 w-20 rounded-3xl sm:w-36" />}>
              <HeaderLinks />
            </Suspense>
          </nav>
          <LanguageSwitch />
        </div>
      </header>

      <section className="py-14 text-center sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {t("Finish your tasks. Reach your goals.")}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pretty text-muted">
          {t("Kaj keeps your tasks, plans and goals in one place.")}
        </p>
        <div className="mt-8 flex min-h-11 flex-wrap justify-center gap-3">
          <Suspense
            fallback={
              <div role="status">
                <span className="sr-only">{t("Loading")}</span>
                <Skeleton className="h-11 w-48 rounded-3xl" />
              </div>
            }
          >
            <HeroLinks />
          </Suspense>
        </div>
      </section>

      <section aria-labelledby="features" className="pb-14 sm:pb-20">
        <h2 id="features" className="text-center text-2xl font-semibold tracking-tight">
          {t("What you can do")}
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl bg-surface p-5">
              <Icon aria-hidden="true" className="size-6 text-accent" />
              <h3 className="mt-3 font-medium">{t(title)}</h3>
              <p className="mt-1 text-sm text-muted">{t(text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="flex justify-center border-t py-4 text-sm">
        <Link
          href="/privacy"
          className="inline-block py-2.5 text-muted underline underline-offset-4 hover:text-foreground"
        >
          {t("Privacy")}
        </Link>
      </footer>
    </main>
  );
}
