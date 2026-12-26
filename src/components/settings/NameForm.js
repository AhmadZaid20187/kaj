"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Form, Input, Label, Spinner, TextField, toast } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";
import FieldMessage from "@/components/ui/FieldMessage";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorCode, getAuthMessage } from "@/lib/auth-errors";
import { USER_NAME_MAX } from "@/lib/user";

export default function NameForm({ name: savedName }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [name, setName] = useState(savedName);
  const [errorCode, setErrorCode] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setErrorCode("");
    setIsPending(true);

    const cleanName = name.trim();
    const code = await getAuthErrorCode(authClient.updateUser({ name: cleanName }));
    setIsPending(false);
    if (code) {
      setErrorCode(code);
      return;
    }
    setName(cleanName);
    toast.success(t("Name saved."));
    router.refresh(); // the top bar shows the name too
  }

  return (
    <Form method="post" className="flex flex-col items-start gap-4" onSubmit={handleSubmit}>
      <TextField
        value={name}
        onChange={setName}
        isRequired
        fullWidth
        maxLength={USER_NAME_MAX}
        autoComplete="name"
        validate={(value) => (value && !value.trim() ? t("Enter your name.") : null)}
      >
        <Label>{t("Name")}</Label>
        <Input variant="secondary" />
        <FieldMessage />
      </TextField>
      {errorCode && (
        <p role="alert" className="text-sm text-danger">
          {getAuthMessage(errorCode, t)}
        </p>
      )}
      <Button type="submit" isPending={isPending} isDisabled={name.trim() === savedName}>
        {isPending && <Spinner color="current" size="sm" aria-label={t("Loading")} />}
        {t("Save name")}
      </Button>
    </Form>
  );
}
