"use client";

import { Toast } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";

// Shows the messages sent with toast.success("...") from any client component
// At the top, so they never cover the buttons of a dialog on phones
export default function Toaster() {
  const { t } = useLanguage();

  // Like HeroUI's own toast, but the close button has a name in the user's language
  return (
    <Toast.Provider placement="top" aria-label={t("Messages")}>
      {({ toast }) => (
        <Toast toast={toast} placement="top" variant={toast.content.variant}>
          <Toast.Indicator variant={toast.content.variant} />
          <Toast.Content>
            <Toast.Title>{toast.content.title}</Toast.Title>
          </Toast.Content>
          <Toast.CloseButton aria-label={t("Close")} />
        </Toast>
      )}
    </Toast.Provider>
  );
}
