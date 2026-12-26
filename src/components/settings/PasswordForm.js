"use client";

import { useState } from "react";
import { Button, Form, Spinner, toast } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";
import PasswordField from "@/components/settings/PasswordField";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorCode, getAuthMessage } from "@/lib/auth-errors";
import { PASSWORD_MIN } from "@/lib/user";

const EMPTY = { current: "", next: "", repeat: "" };

export default function PasswordForm() {
  const { t } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  // A new number gives new fields, so clearing them doesn't show "required" errors
  const [round, setRound] = useState(0);
  const [errorCode, setErrorCode] = useState("");
  const [isPending, setIsPending] = useState(false);

  const field = (key) => ({
    value: values[key],
    onChange: (value) => setValues((old) => ({ ...old, [key]: value })),
  });

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setErrorCode("");
    setIsPending(true);

    const code = await getAuthErrorCode(
      authClient.changePassword({
        currentPassword: values.current,
        newPassword: values.next,
        revokeOtherSessions: true,
      }),
    );
    setIsPending(false);
    if (code) {
      setErrorCode(code);
      return;
    }
    setValues(EMPTY);
    setRound((old) => old + 1);
    toast.success(t("Password changed."));
  }

  return (
    <Form method="post" className="flex flex-col items-start gap-4" onSubmit={handleSubmit}>
      <div key={round} className="flex w-full flex-col gap-4">
        <PasswordField label={t("Current password")} autoComplete="current-password" {...field("current")} />
        <PasswordField
          label={t("New password")}
          description={t("At least {min} characters", { min: PASSWORD_MIN })}
          autoComplete="new-password"
          minLength={PASSWORD_MIN}
          {...field("next")}
        />
        <PasswordField
          label={t("New password again")}
          autoComplete="new-password"
          validate={(value) =>
            value && value !== values.next ? t("The new passwords don't match.") : null
          }
          {...field("repeat")}
        />
      </div>
      {errorCode && (
        <p role="alert" className="text-sm text-danger">
          {getAuthMessage(errorCode, t)}
        </p>
      )}
      <Button type="submit" isPending={isPending}>
        {isPending && <Spinner color="current" size="sm" aria-label={t("Loading")} />}
        {t("Change password")}
      </Button>
    </Form>
  );
}
