import AuthForm from "@/components/auth/AuthForm";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Log in" };

export default async function LoginPage() {
  await redirectIfLoggedIn();
  return <AuthForm mode="login" />;
}
