"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertDialog, Button, Checkbox, Form, Input, Label, Spinner, TextField, toast } from "@heroui/react";
import GoogleButton from "@/components/auth/GoogleButton";
import { useLanguage } from "@/components/language/LanguageProvider";
import PasswordField from "@/components/settings/PasswordField";
import FieldMessage from "@/components/ui/FieldMessage";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorCode, getAuthMessage } from "@/lib/auth-errors";

// The inside of the dialog. Users without a password type their email instead, and
// must have logged in just now. The server checks all of it (see auth.js).
function DeleteForm({ email, hasPassword, hasGoogle, isPending, setIsPending, onClose }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [typedEmail, setTypedEmail] = useState("");
  const [isSure, setIsSure] = useState(false);
  const [errorCode, setErrorCode] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending || !isSure) return;
    setErrorCode("");
    setIsPending(true);

    const code = await getAuthErrorCode(
      authClient.deleteUser(hasPassword ? { password } : { confirmEmail: typedEmail }),
    );
    if (code) {
      setErrorCode(code);
      setIsPending(false);
      return;
    }
    // The button stays in its loading state until the home page opens
    toast.success(t("Your account was deleted."));
    router.replace("/");
    router.refresh();
  }

  return (
    <Form method="post" onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <AlertDialog.Header>
        <AlertDialog.Icon status="danger" />
        <AlertDialog.Heading>{t("Delete your account?")}</AlertDialog.Heading>
      </AlertDialog.Header>
      <AlertDialog.Body className="flex flex-col gap-4 p-1">
        <p className="wrap-anywhere">
          {t(
            "This deletes the account {email} with all its tasks, daily tasks, plans, progress, time entries and projects. You can't undo this.",
            { email },
          )}
        </p>
        {hasPassword ? (
          <PasswordField
            label={t("Your password")}
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={setPassword}
          />
        ) : (
          <TextField
            type="email"
            isRequired
            fullWidth
            autoFocus
            autoComplete="off"
            value={typedEmail}
            onChange={setTypedEmail}
          >
            <Label>{t("Type your email to confirm")}</Label>
            <Input variant="secondary" />
            <FieldMessage />
          </TextField>
        )}
        <Checkbox
          variant="secondary"
          isSelected={isSure}
          onChange={setIsSure}
          className="min-h-10 justify-center"
        >
          <Checkbox.Content>
            <Checkbox.Control className="border border-muted">
              <Checkbox.Indicator />
            </Checkbox.Control>
            {t("Yes, delete my account and all my data")}
          </Checkbox.Content>
        </Checkbox>
      </AlertDialog.Body>
      {errorCode && (
        <p role="alert" className="pt-3 text-sm text-danger">
          {getAuthMessage(errorCode, t)}
        </p>
      )}
      {errorCode === "LOGIN_TOO_OLD" && hasGoogle && (
        <div className="pt-3 pb-4">
          <GoogleButton
            size="sm"
            callbackURL="/dashboard/settings"
            errorCallbackURL="/dashboard/settings"
          >
            {t("Log in again with Google")}
          </GoogleButton>
        </div>
      )}
      <AlertDialog.Footer>
        <Button variant="tertiary" isDisabled={isPending} onPress={onClose}>
          {t("Cancel")}
        </Button>
        <Button type="submit" variant="danger" isDisabled={!isSure} isPending={isPending}>
          {isPending && <Spinner color="current" size="sm" aria-label={t("Loading")} />}
          {t("Delete account")}
        </Button>
      </AlertDialog.Footer>
    </Form>
  );
}

export default function DeleteAccount({ email, hasPassword, hasGoogle }) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);

  return (
    <>
      <Button variant="danger" onPress={() => setIsOpen(true)}>
        {t("Delete account")}
      </Button>
      <AlertDialog.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-md">
            <DeleteForm
              email={email}
              hasPassword={hasPassword}
              hasGoogle={hasGoogle}
              isPending={isPending}
              setIsPending={setIsPending}
              onClose={() => setIsOpen(false)}
            />
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </>
  );
}
