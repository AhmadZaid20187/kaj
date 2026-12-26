import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "@/lib/db";
import { deleteUserData } from "@/lib/delete-user-data";
import { addDefaultProjects } from "@/lib/projects-db";
import { PASSWORD_MAX, PASSWORD_MIN, USER_NAME_MAX } from "@/lib/user";

function checkName(name) {
  if (typeof name !== "string" || !name.trim() || name.length > USER_NAME_MAX) {
    throw new APIError("BAD_REQUEST", {
      message: `Enter a name with ${USER_NAME_MAX} characters or fewer.`,
    });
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

  user: {
    deleteUser: {
      enabled: true,
      // An error here stops the account from being deleted
      beforeDelete: (user) => deleteUserData(user.id),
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
      const name = context.body?.name;
      if (context.path === "/sign-up/email") checkName(name);
      // Other details can be changed without sending a name
      if (context.path === "/update-user" && name !== undefined) checkName(name);
      // Better Auth allows deleting without a password for a day after login
      if (context.path === "/delete-user" && !context.body?.password) {
        throw new APIError("BAD_REQUEST", { message: "Enter your password." });
      }
    }),
  },

  databaseHooks: {
    user: {
      create: {
        // Runs after the new user is saved. Errors are caught, so sign up still
        // works; scripts/add-default-projects.mjs can add the defaults later.
        after: async (user) => {
          try {
            await addDefaultProjects(user.id);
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
