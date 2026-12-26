import AuthForm from "@/components/auth/AuthForm";
import { getGoogleErrorCode } from "@/lib/auth-errors";
import { getGoogleKeys } from "@/lib/google";
import { getT } from "@/lib/language";
import { redirectIfLoggedIn } from "@/lib/session";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Create account") };
}

export default async function RegisterPage({ searchParams }) {
  await redirectIfLoggedIn();
  const { error } = await searchParams; // from a Google login that failed

  return (
    <AuthForm
      mode="register"
      hasGoogle={getGoogleKeys() !== null}
      googleErrorCode={getGoogleErrorCode(error)}
    />
  );
}
