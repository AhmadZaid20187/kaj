"use client";

import { usePathname } from "next/navigation";
import UserMenu from "@/components/dashboard/UserMenu";
import { useLanguage } from "@/components/language/LanguageProvider";
import LanguageSwitch from "@/components/language/LanguageSwitch";
import { NAV_LINKS, isActiveLink } from "@/components/dashboard/nav";

export default function TopBar({ name, email }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const title = NAV_LINKS.find((link) => isActiveLink(link.href, pathname))?.label ?? "Dashboard";

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b bg-surface px-4 lg:px-8">
      {/* Not a heading: each page has its own h1 */}
      <p className="flex-1 truncate font-semibold">{t(title)}</p>
      <LanguageSwitch />
      <UserMenu name={name} email={email} />
    </header>
  );
}
