import Link from "next/link";
import LanguageSwitch from "@/components/language/LanguageSwitch";
import Logo from "@/components/ui/Logo";

// Shared by the log in and sign up pages
export default function AuthLayout({ children }) {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 py-16">
      <div className="absolute end-4 top-4">
        <LanguageSwitch />
      </div>
      <Link href="/" className="rounded-lg py-1 text-2xl font-semibold tracking-tight">
        <Logo />
      </Link>
      {children}
    </main>
  );
}
