import EmptyState from "@/components/ui/EmptyState";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireUser();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-1 text-muted">Your name, password and account.</p>
      <EmptyState title="No settings yet" text="You will be able to change your account here." />
    </>
  );
}
