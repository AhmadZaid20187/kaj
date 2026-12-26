import "server-only";
import { getAuthMessage } from "@/lib/auth-errors";

// The code of the error in auth-errors.js that a demo visitor gets for every change
export const DEMO_ERROR_CODE = "DEMO_READ_ONLY";

const getDemoEmail = () => process.env.DEMO_EMAIL?.trim().toLowerCase();

// The login of the shared demo account, or null. Then there is no demo and no button.
// Never send it to the browser.
export function getDemoLogin() {
  const email = getDemoEmail();
  const password = process.env.DEMO_PASSWORD;
  return email && password ? { email, password } : null;
}

// Needs only the email, so a missing password never lets visitors change the account
export function isDemoUser(user) {
  const email = getDemoEmail();
  return Boolean(email) && user.email.toLowerCase() === email;
}

// What every action returns for the demo user
export function getDemoError(t) {
  return { error: getAuthMessage(DEMO_ERROR_CODE, t) };
}

// Shown in place of the email. The real one of the demo account stays on the server.
export function getShownEmail(user, t) {
  return isDemoUser(user) ? t("Shared demo account") : user.email;
}
