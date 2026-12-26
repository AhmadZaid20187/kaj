"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/dashboard/Icon";
import { useLanguage } from "@/components/language/LanguageProvider";
import { NAV_LINKS, isActiveLink } from "@/components/dashboard/nav";

// The links in the desktop sidebar
export default function NavLinks() {
  const { t } = useLanguage();
  const pathname = usePathname();

  return (
    <nav aria-label={t("Dashboard")}>
      <ul className="flex flex-col gap-1">
        {NAV_LINKS.map(({ href, label, icon }) => {
          const isActive = isActiveLink(href, pathname);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-accent-soft text-accent-soft-foreground"
                    : "text-muted hover:bg-default hover:text-foreground"
                }`}
              >
                <Icon path={icon} />
                {t(label)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
