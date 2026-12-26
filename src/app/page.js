import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-semibold">Kaj</h1>
      <p className="text-muted">Track your tasks, plans and goals.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/register" className="button button--primary">
          Create account
        </Link>
        <Link href="/login" className="button button--tertiary">
          Log in
        </Link>
      </div>
    </main>
  );
}
