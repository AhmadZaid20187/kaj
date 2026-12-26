import AuthForm from "@/components/auth/AuthForm";
import { getGoogleError } from "@/lib/auth-errors";
import { getGoogleKeys } from "@/lib/google";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Create account" };

export default async function RegisterPage({ searchParams }) {
  await redirectIfLoggedIn();
  const { error } = await searchParams; // from a Google login that failed

  return (
    <AuthForm
      mode="register"
      hasGoogle={getGoogleKeys() !== null}
      googleError={getGoogleError(error)}
    />
  );
}
