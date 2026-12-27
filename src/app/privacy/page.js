import Link from "next/link";
import LanguageSwitch from "@/components/language/LanguageSwitch";
import Logo from "@/components/ui/Logo";
import TextWithLink from "@/components/ui/TextWithLink";
import { markText } from "@/lib/i18n";
import { getT } from "@/lib/language";

export async function generateMetadata() {
  const t = await getT();
  return {
    title: t("Privacy"),
    description: t("What Kaj saves about you, where it is kept and how to delete it."),
  };
}

const CONTACT_EMAIL = "ahmadzaid20187@gmail.com";

// Keep this page true: update it, and the date, when the app saves something
// new or starts using another service
const UPDATED = markText("Last updated 27 December 2026");

function Section({ title, children }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function List({ children }) {
  return <ul className="flex list-disc flex-col gap-2 pl-5">{children}</ul>;
}

// name is the first part, in medium weight
function Item({ name, children }) {
  return (
    <li>
      <strong className="font-medium">{name}</strong> {children}
    </li>
  );
}

export default async function PrivacyPage() {
  const t = await getT();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:py-8">
      <header className="flex items-center justify-between gap-3">
        <Link href="/" className="rounded-lg py-1.5 text-xl font-semibold tracking-tight">
          <Logo />
        </Link>
        <LanguageSwitch />
      </header>

      <h1 className="mt-10 text-3xl font-semibold tracking-tight">{t("Privacy")}</h1>
      <p className="mt-2 text-muted">{t(UPDATED)}</p>

      <div className="mt-8 flex flex-col gap-8 leading-relaxed">
        <p>{t("Kaj saves what it needs to run your account and show you your tasks and plans. It has no ads and no visitor tracking, and it doesn't sell your data.")}</p>

        <Section title={t("What is saved")}>
          <List>
            <Item name={t("Your account:")}>
              {t("your name, your email address, when you signed up, and your password, if you have one. The password is saved scrambled (hashed), so nobody can read it, not even us.")}
            </Item>
            <Item name={t("From Google:")}>
              {t("if you continue with Google or connect it, Google shares your name, email address, the address of your profile picture and the ID of your Google account. Kaj saves these with the login tokens that Google gives. It can't see your Google password, your emails or your contacts.")}
            </Item>
            <Item name={t("Your tasks:")}>
              {t("the title, note, status, priority, project, plan and due date, and the days you added and finished them.")}
            </Item>
            <Item name={t("Your daily tasks:")}>
              {t("the title, note and time, the day you added them, and each day you ticked them.")}
            </Item>
            <Item name={t("Your projects:")}>
              {t("the name, icon and color. New accounts start with a few.")}
            </Item>
            <Item name={t("Your plans:")}>
              {t("the goal, note, type, target, unit, and start and end dates.")}
            </Item>
            <Item name={t("Your progress entries:")}>
              {t("the amount and date of each one you add to a plan.")}
            </Item>
            <Item name={t("Your time entries:")}>
              {t("what you did, for how long, the type, project and day, and when you added it.")}
            </Item>
            <Item name={t("Your logins:")}>
              {t("for each login, the time, your IP address and the type of browser and device.")}
            </Item>
            <Item name={t("Demo visits:")}>
              {t("opening the demo is saved as a login to the shared demo account, with your IP address and type of browser. Other demo visitors can't see it.")}
            </Item>
            <Item name={t("Tries:")}>
              {t("a short count of requests from an IP address, for example when logging in. It stops people from guessing passwords.")}
            </Item>
          </List>
          <p>{t("Please don't write passwords or card numbers in your tasks, plans, time entries or notes.")}</p>
        </Section>

        <Section title={t("In your browser")}>
          <p>{t("Kaj uses one cookie to keep you logged in. While you log in with Google, another one protects that login. It ends after a few minutes. If you choose BN or EN, the cookie kaj-language remembers your language for one year. You are logged out if you don't use Kaj for about 7 days. When you log in or out, or change your account, a small entry in your browser's storage tells your other open Kaj tabs. It holds no name, email, tasks, plans or time entries.")}</p>
        </Section>

        <Section title={t("Services Kaj uses")}>
          <List>
            <li>
              <TextWithLink text={t('{link} is the database. Everything listed under "What is saved" is kept there.')}>
                <strong className="font-medium">MongoDB Atlas</strong>
              </TextWithLink>
            </li>
            <li>
              <TextWithLink text={t("{link} hosts the website. Every visit goes through it, so it handles your IP address and the data you send.")}>
                <strong className="font-medium">Vercel</strong>
              </TextWithLink>
            </li>
            <li>
              <TextWithLink text={t("{link} is used only if you choose to log in with it. It then knows that you use Kaj.")}>
                <strong className="font-medium">Google</strong>
              </TextWithLink>
            </li>
          </List>
          <p>{t("Your data is not sent to any other company.")}</p>
        </Section>

        <Section title={t("Who can see your data")}>
          <p>{t("Other users can't see your data. The person who runs Kaj can open the database, and could see your name, email, tasks, daily tasks, projects, plans, progress entries, time entries and logins there.")}</p>
        </Section>

        <Section title={t("Changing and deleting your data")}>
          <p>{t("You can change or delete tasks, daily tasks, projects, plans and time entries at any time, and delete progress entries. Deleting a daily task also deletes the days you ticked it. You can change your name, and your password if you have one, in Settings.")}</p>
          <p>{t("To delete everything, open Settings and choose Delete account. This removes your account, tasks, daily tasks, projects, plans, progress entries, time entries and login records from the database right away. It can't be undone. The count of tries has no name or email in it, and is removed separately. If you used Google, you can also remove Kaj in the settings of your Google account.")}</p>
          <p>{t("Until you delete your account, your data is kept, including records of old logins that ended without logging out.")}</p>
        </Section>

        <Section title={t("Questions")}>
          <p>
            <TextWithLink text={t("Write to {link}.")}>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="-my-2.5 inline-block py-2.5 font-medium wrap-anywhere underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
            </TextWithLink>
          </p>
        </Section>
      </div>
    </main>
  );
}
