"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Spinner } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";
import { getAuthErrorCode, getAuthMessage } from "@/lib/auth-errors";

// The same kind of answer as an authClient call, for getAuthErrorCode()
async function logInToDemo() {
  const response = await fetch("/api/demo", { method: "POST" });
  if (response.ok) return { error: null };
  const { code } = await response.json().catch(() => ({}));
  return { error: { code, status: response.status } };
}

// The other props go to the button
export default function TryDemo(props) {
  const { t } = useLanguage();
  const router = useRouter();
  const [errorCode, setErrorCode] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function openDemo() {
    setErrorCode("");
    setIsPending(true);
    const code = await getAuthErrorCode(logInToDemo());
    if (code) {
      setErrorCode(code);
      setIsPending(false);
      return;
    }
    // The button stays in its loading state until the dashboard opens
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <Button variant="outline" isPending={isPending} onPress={openDemo} {...props}>
        {isPending && <Spinner color="current" size="sm" aria-label={t("Loading")} />}
        {t("Try demo")}
      </Button>
      {errorCode && (
        <p role="alert" className="text-sm text-danger">
          {getAuthMessage(errorCode, t)}
        </p>
      )}
    </div>
  );
}
