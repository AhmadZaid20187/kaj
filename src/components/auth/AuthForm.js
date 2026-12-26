"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Description, Form, Input, Label, Spinner, TextField, toast } from "@heroui/react";
import GoogleButton from "@/components/auth/GoogleButton";
import { useLanguage } from "@/components/language/LanguageProvider";
import FieldMessage from "@/components/ui/FieldMessage";
import TextWithLink from "@/components/ui/TextWithLink";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorCode, getAuthMessage } from "@/lib/auth-errors";
import { isFullEmail, PASSWORD_MAX, PASSWORD_MIN, USER_NAME_MAX } from "@/lib/user";

// One form for /login and /register. googleErrorCode is set after a Google login
// that failed. /login first asks for the email only. It never checks if the
// email has an account, because that would show strangers who uses Kaj.
export default function AuthForm({ mode, hasGoogle, googleErrorCode = "" }) {
  const { t } = useLanguage();
  const router = useRouter();
  const emailRef = useRef(null);
  const [errorCode, setErrorCode] = useState(googleErrorCode);
  const [isPending, setIsPending] = useState(false);
  const isRegister = mode === "register";
  const text = isRegister
    ? {
        title: t("Create account"),
        description: t("Set up your Kaj account."),
        button: t("Create account"),
        question: t("Already have an account?"),
        link: { href: "/login", label: t("Log in") },
      }
    : {
        title: t("Log in"),
        description: t("Welcome back."),
        button: t("Log in"),
        question: t("New to Kaj?"),
        link: { href: "/register", label: t("Create an account") },
      };
  // Once shown it stays, so correcting the email doesn't clear the password
  const [showPassword, setShowPassword] = useState(isRegister);

  const [email, setEmail] = useState("");

  // The browser can fill in the email before this code runs, or without telling
  // the page. globals.css starts an animation on a filled-in email box.
  const checkEmail = () => {
    const input = emailRef.current;
    setEmail(input.value);
    if (isFullEmail(input.value) || input.matches(":autofill")) setShowPassword(true);
  };
  useEffect(checkEmail, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    if (!showPassword) {
      setShowPassword(true); // the browser accepts a few more emails than isFullEmail
      return;
    }

    const form = new FormData(event.currentTarget);
    const password = form.get("password");

    setErrorCode("");
    setIsPending(true);

    const code = await getAuthErrorCode(
      isRegister
        ? authClient.signUp.email({ name: form.get("name").trim(), email: email.trim(), password })
        : authClient.signIn.email({ email: email.trim(), password }),
    );
    if (code) {
      setErrorCode(code);
      setIsPending(false);
      return;
    }

    toast.success(isRegister ? t("Account created.") : t("You are logged in."));
    // The button stays in its loading state until the dashboard opens
    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <Card className="w-full max-w-sm p-6">
      <Card.Header>
        <h1 className="text-xl font-semibold">{text.title}</h1>
        <Card.Description>{text.description}</Card.Description>
      </Card.Header>

      <Card.Content>
        {hasGoogle && (
          <>
            <GoogleButton fullWidth callbackURL="/dashboard" errorCallbackURL={`/${mode}`}>
              {t("Continue with Google")}
            </GoogleButton>
            <p className="my-4 flex items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
              {t("or")}
            </p>
          </>
        )}
        {/* method="post" keeps the password out of the URL if JavaScript hasn't loaded */}
        <Form method="post" className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {isRegister && (
            <TextField
              name="name"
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
          )}

          <TextField
            name="email"
            type="email"
            isRequired
            fullWidth
            autoComplete={isRegister ? "email" : "username"}
            value={email}
            onChange={checkEmail}
          >
            <Label>{t("Email")}</Label>
            <Input
              ref={emailRef}
              variant="secondary"
              placeholder="you@example.com"
              className="autofill-check"
              onAnimationStart={checkEmail}
            />
            <FieldMessage />
          </TextField>

          {showPassword && (
            <TextField
              name="password"
              type="password"
              isRequired
              fullWidth
              minLength={isRegister ? PASSWORD_MIN : undefined}
              maxLength={PASSWORD_MAX}
              autoComplete={isRegister ? "new-password" : "current-password"}
            >
              <Label>{t("Password")}</Label>
              <Input variant="secondary" />
              {isRegister && (
                <Description>{t("At least {min} characters", { min: PASSWORD_MIN })}</Description>
              )}
              <FieldMessage minLength={PASSWORD_MIN} />
            </TextField>
          )}

          {errorCode && (
            <p role="alert" className="text-sm text-danger">
              {getAuthMessage(errorCode, t)}
            </p>
          )}

          <Button type="submit" fullWidth isPending={isPending}>
            {isPending && <Spinner color="current" size="sm" aria-label={t("Loading")} />}
            {showPassword ? text.button : t("Continue")}
          </Button>
        </Form>
      </Card.Content>

      <Card.Footer className="flex-col gap-3 text-sm">
        <p>
          <span className="text-muted">{text.question}</span>{" "}
          <Link
            href={text.link.href}
            className="-my-2.5 inline-block py-2.5 font-medium underline underline-offset-4"
          >
            {text.link.label}
          </Link>
        </p>
        {isRegister && (
          <p className="text-center text-muted">
            <TextWithLink text={t("See what Kaj saves in {link}")}>
              <Link
                href="/privacy"
                className="-my-2.5 inline-block py-2.5 underline underline-offset-4 hover:text-foreground"
              >
                {t("Privacy")}
              </Link>
            </TextWithLink>
          </p>
        )}
      </Card.Footer>
    </Card>
  );
}
