"use client";

import { startTransition, useId, useOptimistic } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/language/LanguageProvider";
import { LANGUAGE_COOKIE } from "@/lib/i18n";

// The names are for screen readers, each in its own language
const CHOICES = [
  { code: "bn", label: "BN", name: "বাংলা" },
  { code: "en", label: "EN", name: "English" },
];

const ONE_YEAR = 365 * 24 * 60 * 60; // in seconds

function saveLanguage(code) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LANGUAGE_COOKIE}=${code}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax${secure}`;
}

export default function LanguageSwitch() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const groupName = useId();
  // The switch moves at once, while the page is still getting its new text
  const [shown, setShown] = useOptimistic(language);

  function choose(code) {
    saveLanguage(code);
    startTransition(() => {
      setShown(code);
      // Not a full reload, so text the user has typed stays
      router.refresh();
    });
  }

  return (
    <div
      role="radiogroup"
      aria-label={t("Language")}
      className="flex shrink-0 rounded-full border border-accent p-0.5 text-xs font-medium"
    >
      {CHOICES.map(({ code, label, name }) => (
        <label
          key={code}
          // The ::before makes the area to tap 40px high
          className="relative flex h-7 w-9 cursor-pointer items-center justify-center rounded-full text-muted before:absolute before:inset-x-0 before:-inset-y-1.5 hover:text-foreground has-checked:bg-accent has-checked:text-accent-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
        >
          <input
            type="radio"
            name={groupName}
            value={code}
            checked={shown === code}
            onChange={() => choose(code)}
            aria-label={name}
            lang={code}
            className="sr-only"
          />
          <span aria-hidden="true">{label}</span>
        </label>
      ))}
    </div>
  );
}
