// Turns Better Auth's answers into messages for the user. A message is kept as a code
// until it is shown, so it changes with the language too.
import { markText } from "@/lib/i18n";
import { FRESH_LOGIN_MINUTES, PASSWORD_MAX, PASSWORD_MIN, USER_NAME_MAX } from "@/lib/user";

// From ?error=... in the address, after a failed Google login
const GOOGLE_ERRORS = {
  account_not_linked: {
    text: markText(
      "This email already has a password. Log in with it, then connect Google in Settings.",
    ),
  },
  access_denied: { text: markText("Google login was cancelled.") },
  email_does_not_match: {
    text: markText("Choose the Google account that has the same email as your Kaj account."),
  },
  account_already_linked_to_different_user: {
    text: markText("That Google account is already connected to another Kaj account."),
  },
  google_failed: { text: markText("Google login didn't work. Please try again.") },
};

// Codes from Better Auth, from auth.js and from getAuthErrorCode() below
const AUTH_ERRORS = {
  INVALID_EMAIL_OR_PASSWORD: { text: markText("Wrong email or password.") },
  INVALID_PASSWORD: { text: markText("Your current password is wrong.") },
  INVALID_EMAIL: { text: markText("Enter a full email address, such as you@example.com.") },
  PASSWORD_TOO_SHORT: {
    text: markText("Use {min} characters or more."),
    values: { min: PASSWORD_MIN },
  },
  PASSWORD_TOO_LONG: {
    text: markText("Use {max} characters or fewer."),
    values: { max: PASSWORD_MAX },
  },
  USER_ALREADY_EXISTS: {
    text: markText("An account with this email already exists. Log in instead."),
  },
  NAME_NOT_VALID: {
    text: markText("Enter a name with {max} characters or fewer."),
    values: { max: USER_NAME_MAX },
  },
  PASSWORD_MISSING: { text: markText("Enter your password.") },
  EMAIL_NOT_CONFIRMED: { text: markText("Type the email address of this account.") },
  LOGIN_TOO_OLD: {
    text: markText(
      "You logged in more than {minutes} minutes ago. Log in again, then delete your account.",
    ),
    values: { minutes: FRESH_LOGIN_MINUTES },
  },
  // The demo account can only be looked at (see demo.js)
  DEMO_READ_ONLY: {
    text: markText("This is a read-only demo. Sign up to add your own tasks."),
  },
  DEMO_NOT_AVAILABLE: {
    text: markText("The demo isn't available right now. Please try again later."),
  },
  LOGGED_OUT: { text: markText("You are logged out. Log in and try again.") },
  TOO_MANY_TRIES: { text: markText("Too many tries. Wait a moment and try again.") },
  OFFLINE: { text: markText("Couldn't reach Kaj. Check your internet and try again.") },
  FAILED: { text: markText("Something went wrong. Please try again.") },
};

const ERRORS = { ...GOOGLE_ERRORS, ...AUTH_ERRORS };

// ?error=... can be anything, because people can change the address
export function getGoogleErrorCode(code) {
  if (!code) return "";
  return Object.hasOwn(GOOGLE_ERRORS, code) ? code : "google_failed";
}

function getCode({ code, status }) {
  if (code?.startsWith("USER_ALREADY_EXISTS")) return "USER_ALREADY_EXISTS";
  if (code && Object.hasOwn(AUTH_ERRORS, code)) return code;
  if (status === 401) return "LOGGED_OUT";
  if (status === 429) return "TOO_MANY_TRIES";
  return "FAILED"; // never Better Auth's own text, which is always English
}

// Waits for an authClient call. Returns "" when it worked, or the code of the error.
export async function getAuthErrorCode(request) {
  try {
    const { error } = await request;
    return error ? getCode(error) : "";
  } catch {
    return "OFFLINE";
  }
}

// The message for a code from above, in the user's language
export function getAuthMessage(code, t) {
  const { text, values } = ERRORS[code];
  return t(text, values);
}
