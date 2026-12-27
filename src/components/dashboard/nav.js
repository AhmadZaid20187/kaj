import { markText } from "@/lib/i18n";

// The links of the sidebar and the bottom bar. The top bar also reads its page title from here.
// The labels are translated where they are shown.
// icon: the path of a 24x24 outline icon
export const NAV_LINKS = [
  { href: "/dashboard", label: markText("Overview"), icon: "M4 4h6v7H4zM14 4h6v4h-6zM14 12h6v8h-6zM4 15h6v5H4z" },
  { href: "/dashboard/tasks", label: markText("Tasks"), icon: "M9 11l3 3 8-8M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" },
  { href: "/dashboard/daily", label: markText("Daily"), icon: "M4 6h16v14H4zM8 3v5M16 3v5M9 14l2 2 4-4" },
  { href: "/dashboard/plans", label: markText("Plans"), icon: "M5 21V4M5 4h13l-3 4 3 4H5" },
  { href: "/dashboard/report", label: markText("Report"), icon: "M5 20v-8M12 20V4M19 20v-5" },
  { href: "/dashboard/projects", label: markText("Projects"), icon: "M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" },
  { href: "/dashboard/settings", label: markText("Settings"), icon: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4" },
];

// Overview matches only its own page; the others also match pages inside them
export function isActiveLink(href, pathname) {
  if (href === "/dashboard") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
