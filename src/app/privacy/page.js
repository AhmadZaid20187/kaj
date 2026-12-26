import Link from "next/link";
import LanguageSwitch from "@/components/language/LanguageSwitch";
import Logo from "@/components/ui/Logo";

export const metadata = {
  title: "Privacy",
  description: "What Kaj saves about you, where it is kept and how to delete it.",
};

const CONTACT_EMAIL = "ahmadzaid20187@gmail.com";

// Keep this page true: update it, and the date, when the app saves something
// new or starts using another service
const UPDATED = "26 December 2026";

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

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:py-8">
      <header className="flex items-center justify-between gap-3">
        <Link href="/" className="rounded-lg py-1.5 text-xl font-semibold tracking-tight">
          <Logo />
        </Link>
        <LanguageSwitch />
      </header>

      <h1 className="font-title mt-10 text-3xl">Privacy</h1>
      <p className="mt-2 text-muted">Last updated {UPDATED}</p>

      <div className="mt-8 flex flex-col gap-8 leading-relaxed">
        <p>
          Kaj saves what it needs to run your account and show you your tasks and plans. It has no ads
          and no visitor tracking, and it doesn&apos;t sell your data.
        </p>

        <Section title="What is saved">
          <List>
            <li>
              <strong className="font-medium">Your account:</strong> your name, your email address,
              when you signed up, and your password, if you have one. The password is saved scrambled
              (hashed), so nobody can read it, not even us.
            </li>
            <li>
              <strong className="font-medium">From Google:</strong> if you continue with Google or
              connect it, Google shares your name, email address, the address of your profile picture
              and the ID of your Google account. Kaj saves these with the login tokens that Google
              gives. It can&apos;t see your Google password, your emails or your contacts.
            </li>
            <li>
              <strong className="font-medium">Your tasks:</strong> the title, note, status, priority,
              project, plan and due date, and the days you added and finished them.
            </li>
            <li>
              <strong className="font-medium">Your daily tasks:</strong> the title, note and time, the
              day you added them, and each day you ticked them.
            </li>
            <li>
              <strong className="font-medium">Your projects:</strong> the name, icon and color. New
              accounts start with a few.
            </li>
            <li>
              <strong className="font-medium">Your plans:</strong> the goal, note, type, target, unit,
              and start and end dates.
            </li>
            <li>
              <strong className="font-medium">Your progress entries:</strong> the amount and date of
              each one you add to a plan.
            </li>
            <li>
              <strong className="font-medium">Your logins:</strong> for each login, the time, your IP
              address and the type of browser and device.
            </li>
            <li>
              <strong className="font-medium">Tries:</strong> a short count of requests from an IP
              address, for example when logging in. It stops people from guessing passwords.
            </li>
          </List>
          <p>Please don&apos;t write passwords or card numbers in your tasks, plans or notes.</p>
        </Section>

        <Section title="In your browser">
          <p>
            Kaj uses one cookie, which keeps you logged in. While you log in with Google, a second one
            protects that login. It ends after a few minutes. You are logged out if you don&apos;t use
            Kaj for about 7 days. When you log in or out, or change your account, a small entry in your
            browser&apos;s storage tells your other open Kaj tabs. It holds no name, email, tasks or
            plans.
          </p>
        </Section>

        <Section title="Services Kaj uses">
          <List>
            <li>
              <strong className="font-medium">MongoDB Atlas</strong> is the database. Everything listed
              under &quot;What is saved&quot; is kept there.
            </li>
            <li>
              <strong className="font-medium">Vercel</strong> hosts the website. Every visit goes
              through it, so it handles your IP address and the data you send.
            </li>
            <li>
              <strong className="font-medium">Google</strong> is used only if you choose to log in with
              it. It then knows that you use Kaj.
            </li>
          </List>
          <p>Your data is not sent to any other company.</p>
        </Section>

        <Section title="Who can see your data">
          <p>
            Other users can&apos;t see your data. The person who runs Kaj can open the database, and
            could see your name, email, tasks, daily tasks, projects, plans, progress entries and logins
            there.
          </p>
        </Section>

        <Section title="Changing and deleting your data">
          <p>
            You can change or delete tasks, daily tasks, projects and plans at any time, and delete
            progress entries. Deleting a daily task also deletes the days you ticked it. You can change
            your name, and your password if you have one, in Settings.
          </p>
          <p>
            To delete everything, open Settings and choose Delete account. This removes your account,
            tasks, daily tasks, projects, plans, progress entries and login records from the database
            right away. It can&apos;t be undone. The count of tries has no name or email in it, and is
            removed separately. If you used Google, you can also remove Kaj in the settings of your
            Google account.
          </p>
          <p>
            Until you delete your account, your data is kept, including records of old logins that ended
            without logging out.
          </p>
        </Section>

        <Section title="Questions">
          <p>
            Write to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="-my-2.5 inline-block py-2.5 font-medium wrap-anywhere underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </Section>
      </div>
    </main>
  );
}
