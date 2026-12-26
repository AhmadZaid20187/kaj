"use client";

import { createContext, useContext, useMemo } from "react";
import { createT } from "@/lib/i18n";

const LanguageContext = createContext(null);

// In the root layout. messages comes from the server: the Bangla text, or null.
export default function LanguageProvider({ language, messages, children }) {
  const value = useMemo(
    () => ({ language, t: createT(language, messages) }),
    [language, messages],
  );
  return <LanguageContext value={value}>{children}</LanguageContext>;
}

// { language, t } for client components. Server components use getT().
export function useLanguage() {
  return useContext(LanguageContext);
}
