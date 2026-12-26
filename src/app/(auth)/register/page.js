import AuthForm from "@/components/auth/AuthForm";
import { redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Create account" };

export default async function RegisterPage() {
  await redirectIfLoggedIn();
  return <AuthForm mode="register" />;
}
