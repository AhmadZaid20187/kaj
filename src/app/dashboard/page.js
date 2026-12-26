import LogOutButton from "@/components/auth/LogOutButton";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-semibold wrap-anywhere">Hello, {user.name}</h1>
      <LogOutButton />
    </main>
  );
}
