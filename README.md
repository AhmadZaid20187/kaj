# Kaj

Kaj is a personal task and plan tracker. You save your tasks, set goals with a start and end date,
and see how far you are.

You can try it without an account: press **Try demo** on the home page. The demo is read-only and uses
sample data.

## Features

- **Tasks:** add, edit and delete tasks with a note, status, priority, project, plan and due date.
  Search them and filter by status, priority, project and due date. The filters are kept in the URL.
- **Daily tasks:** things you do every day, with an optional time and note. Tick them for today and see
  how many are done.
- **Projects:** new accounts start with 4, and you can add your own with an icon and color.
- **Plans:** a goal for one day, for one month to one year, or for a lifetime. You reach it by finishing
  tasks, or by adding up a number such as km or pages. Write the tasks while making the plan, and tick
  them in a checklist on its page. Each plan shows how much is done. Plans of a month or
  longer with an end date also show how much of the time has passed and if you are on track or behind,
  with a chart of the planned and the real progress.
- **Report:** write what you spent time on, as useful, rest or wasted time, and see it for any day with
  the tasks you finished and your daily tasks.
- **Overview:** your daily tasks with the ones you missed in the last 7 days, what is due today and what
  is late, a chart of the tasks finished in the last 14 days, and all your plans with their
  progress.
- **Account:** sign up and log in with email and password or with Google, connect Google later, change
  your name and password, or delete your account with all its data.
- **Demo:** one shared, read-only account whose sample data is new every day.
- **Bangla and English:** a BN / EN switch on every page, with Bangla digits and dates. The choice is
  remembered in a cookie. What users write is never translated.
- Works on phones, tablets and computers, and has loading, empty and error states.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, Server Actions) and React 19, in JavaScript
- [MongoDB](https://www.mongodb.com) with the official Node.js driver
- [Better Auth](https://www.better-auth.com) for accounts and logins, with
  Google login
- [HeroUI](https://heroui.com) 3 and [Tailwind CSS](https://tailwindcss.com) 4
- [Recharts](https://recharts.org) for charts, [Zod](https://zod.dev) for checking input, and
  [Lucide](https://lucide.dev) for icons

## Run it locally

You need Node.js 20.19 or newer and a MongoDB database that supports transactions. MongoDB Atlas does,
and so does a local replica set.

1. Get the code, open its folder in a terminal, and install the packages:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values.

3. Optional: turn on Google login. In the
   [Google Cloud console](https://console.cloud.google.com/auth/clients), create a client of the type
   "Web application". Add the redirect URI `http://localhost:3000/api/auth/callback/google`, and the
   same path on your live address.

4. Optional: create the demo account and its sample data. Set `DEMO_EMAIL` and `DEMO_PASSWORD` first. It
   is safe to run more than once.

   ```bash
   node --env-file=.env.local scripts/seed-demo.mjs
   ```

5. Start the app, and open the address it prints:

   ```bash
   npm run dev
   ```

`npm run lint` checks the code, and `npm run build` makes the production build.

The Bangla text is in `src/messages/bn.js`, and its keys are the English texts in the code.
`node scripts/check-bangla.mjs` lists the texts that have no Bangla yet and the ones that are no longer
used.

## Environment variables

These are secret. Keep the values in `.env.local`, which Git ignores, and never commit them.

| Name | What it is |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `MONGODB_DB` | Database name |
| `BETTER_AUTH_SECRET` | At least 32 random characters |
| `BETTER_AUTH_URL` | Address of the app |
| `DEMO_EMAIL` | Email of the demo account (optional) |
| `DEMO_PASSWORD` | Password of the demo account (optional) |
| `GOOGLE_CLIENT_ID` | Client ID for Google login (optional) |
| `GOOGLE_CLIENT_SECRET` | Client secret for Google login (optional) |

The app works without the optional ones. It then hides **Try demo** or **Continue with
Google**.

## Problems I solved

- **Dates that don't move.** A date saved with a time can become another day in another timezone. Dates
  are saved as plain text like `2026-12-26`, and "today" is always the day in Asia/Dhaka, wherever the
  server is. See `src/lib/dates.js`.
- **Numbers that are never out of date.** The progress of a plan and the numbers on the overview aren't
  saved, and neither is the count of daily tasks done. They are worked out from the tasks, entries and
  ticks each time. See `src/queries/`.
- **Ticks that stay on the right day.** A tick sends the day on the page and the state the user wants, not
  "switch it". So a page left open past midnight still ticks the day it shows, and sending a tick twice
  changes nothing. A unique index in MongoDB allows one tick per task and day. See
  `src/actions/daily.js`.
- **Keeping each user's data private.** Every query and action finds the logged-in user on the server
  and filters by that user. A user id sent by the browser is never used.
- **Deleting an account safely.** The password is checked on the server. Users who only have Google type
  their email and must have logged in within the last 10 minutes. Then the user's tasks, daily tasks
  and their ticks, progress entries, time entries, plans and projects are deleted in one database
  transaction: all or nothing. See `src/lib/delete-user-data.js`.
- **A demo nobody can break.** Every action refuses the demo user on the server. A demo visitor's browser
  can only ask Better Auth to log in (also with Google), sign up or log out. So one visitor can't change
  the password, log others out or see their IP addresses. See `src/lib/auth.js`.
- **Demo data that is always from today.** The first visit on a new day replaces the sample data, with all
  dates counted from today. Everything has a fixed id and is saved in one database transaction, so two
  visitors at once can't create duplicates. See `src/lib/demo-data.js`.
- **Google login without account theft.** Someone could sign up with another person's email and wait for
  them to use Google. So Google opens an existing account only when its email is verified. Otherwise the
  owner logs in with the password and connects Google in Settings.
- **A login page that gives nothing away.** The password box appears as soon as an email is complete. The
  page never asks the server if the email has an account.
- **Limiting password guesses.** The number of tries is kept in MongoDB, so it is shared by all servers.
  Opening the demo counts too.
