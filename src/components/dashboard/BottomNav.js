"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/dashboard/Icon";
import { useLanguage } from "@/components/language/LanguageProvider";
import { NAV_LINKS, isActiveLink } from "@/components/dashboard/nav";

// The sidebar links at the bottom of the screen, for phones and small tablets
export default function BottomNav() {
  const { t } = useLanguage();
  const pathname = usePathname();

  return (
    <nav aria-label={t("Dashboard")} className="sticky bottom-0 z-10 border-t bg-surface px-1 lg:hidden">
      <ul className="mx-auto flex max-w-xl">
        {NAV_LINKS.map(({ href, label, icon }) => {
          const isActive = isActiveLink(href, pathname);
          return (
            <li key={href} className="min-w-0 flex-1">
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-16 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-medium -outline-offset-2 transition-colors ${
                  isActive ? "text-accent-soft-foreground" : "text-muted hover:text-foreground"
                }`}
              >
                <span className={`rounded-full px-3 py-1 ${isActive ? "bg-accent-soft" : ""}`}>
                  <Icon path={icon} />
                </span>
                {t(label)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
