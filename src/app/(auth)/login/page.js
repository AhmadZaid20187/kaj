import AuthForm from "@/components/auth/AuthForm";
import TryDemo from "@/components/demo/TryDemo";
import { getGoogleErrorCode } from "@/lib/auth-errors";
import { getDemoLogin } from "@/lib/demo";
import { getGoogleKeys } from "@/lib/google";
import { getT } from "@/lib/language";
import { redirectIfLoggedIn } from "@/lib/session";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Log in") };
}

export default async function LoginPage({ searchParams }) {
  await redirectIfLoggedIn();
  const { error } = await searchParams; // from a Google login that failed

  return (
    <>
      <AuthForm
        mode="login"
        hasGoogle={getGoogleKeys() !== null}
        googleErrorCode={getGoogleErrorCode(error)}
      />
      {getDemoLogin() && <TryDemo />}
    </>
  );
}
