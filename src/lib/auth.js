import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "@/lib/db";
import { deleteUserData } from "@/lib/delete-user-data";
import { DEMO_ERROR_CODE, isDemoUser } from "@/lib/demo";
import { getGoogleKeys } from "@/lib/google";
import { getLanguage } from "@/lib/language";
import { addDefaultProjects } from "@/lib/projects-db";
import {
  FRESH_LOGIN_MINUTES,
  getLoginMethods,
  PASSWORD_MAX,
  PASSWORD_MIN,
  USER_NAME_MAX,
} from "@/lib/user";

// All that a demo visitor's browser may ask Better Auth for. Everything else is refused:
// changing the account, but also reading, because the list of logins has the IP
// addresses of other visitors. The two Google paths log the visitor in to their own
// account. Connecting Google to this one is "/link-social", so it is refused.
const DEMO_PATHS = [
  "/sign-in/email",
  "/sign-up/email",
  "/sign-out",
  "/sign-in/social",
  "/callback/:id",
];

const googleKeys = getGoogleKeys();

// An error with a code that auth-errors.js has a message for
const badRequest = (code) => new APIError("BAD_REQUEST", { code, message: code });

const getDemoRefusal = () =>
  new APIError("FORBIDDEN", { code: DEMO_ERROR_CODE, message: DEMO_ERROR_CODE });

async function checkDemo(context) {
  // Our own server code has no request, and only reads the session
  if (!context.request || DEMO_PATHS.includes(context.path)) return;
  const login = await getSessionFromCtx(context);
  if (login && isDemoUser(login.user)) throw getDemoRefusal();
}

function checkName(name) {
  if (typeof name !== "string" || !name.trim() || name.length > USER_NAME_MAX) {
    throw badRequest("NAME_NOT_VALID");
  }
}

// Better Auth allows deleting without a password for a day after login. Here,
// users with a password must give it. The others, who only use Google, must type
// their email and have logged in just now.
async function checkDelete(context) {
  const login = await getSessionFromCtx(context);
  if (!login) return; // Better Auth refuses it

  const accounts = await context.context.internalAdapter.findAccounts(login.user.id);
  if (getLoginMethods(accounts).hasPassword) {
    if (!context.body?.password) throw badRequest("PASSWORD_MISSING");
    return;
  }

  const { confirmEmail } = context.body ?? {};
  if (
    typeof confirmEmail !== "string" ||
    confirmEmail.trim().toLowerCase() !== login.user.email.toLowerCase()
  ) {
    throw badRequest("EMAIL_NOT_CONFIRMED");
  }
  const age = Date.now() - new Date(login.session.createdAt).getTime();
  if (!(age <= FRESH_LOGIN_MINUTES * 60 * 1000)) {
    throw badRequest("LOGIN_TOO_OLD");
  }
}

// Better Auth server config. It saves its data in the "user", "session", "account",
// "verification" and "rateLimit" collections.
export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  // Passing client turns on transactions, so sign up saves everything or nothing
  database: mongodbAdapter(db, { client }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: PASSWORD_MIN,
    maxPasswordLength: PASSWORD_MAX,
  },

  socialProviders: googleKeys
    ? {
        google: {
          ...googleKeys,
          prompt: "select_account",
          // Google can leave the name out, or send a very long one
          mapProfileToUser: ({ name, email }) => ({
            name: (name?.trim() || email.split("@")[0]).slice(0, USER_NAME_MAX),
          }),
        },
      }
    : {},

  // Google logs in to an existing account only when the email of that account is
  // verified (requireLocalEmailVerified, on by default). Otherwise someone could
  // sign up with another person's email and wait for them to use Google.
  account: { encryptOAuthTokens: true },

  // For a Google login that took too long, when the page it started from isn't known
  onAPIError: { errorURL: "/login" },

  user: {
    deleteUser: {
      enabled: true,
      // An error here stops the account from being deleted
      beforeDelete: async (user) => {
        if (isDemoUser(user)) throw getDemoRefusal();
        await deleteUserData(user.id);
      },
    },
  },

  rateLimit: {
    // In MongoDB, so every server shares one count and a restart doesn't reset it.
    // Better Auth only limits in production, not with "npm run dev".
    storage: "database",
    // Better Auth already limits login and password changes like this. Deleting
    // checks a password too, so it must not be a way to guess it.
    customRules: { "/delete-user": { window: 10, max: 3 } },
  },

  hooks: {
    before: createAuthMiddleware(async (context) => {
      await checkDemo(context);
      const name = context.body?.name;
      if (context.path === "/sign-up/email") checkName(name);
      // Other details can be changed without sending a name
      if (context.path === "/update-user" && name !== undefined) checkName(name);
      if (context.path === "/delete-user") await checkDelete(context);
    }),
  },

  databaseHooks: {
    user: {
      create: {
        // Runs after the new user is saved. Errors are caught, so sign up still
        // works; scripts/add-default-projects.mjs can add the defaults later.
        after: async (user) => {
          try {
            await addDefaultProjects(user.id, await getLanguage());
          } catch (error) {
            console.error("Adding default projects failed:", error);
          }
        },
      },
    },
  },

  // Must stay last: lets server actions set cookies
  plugins: [nextCookies()],
});
