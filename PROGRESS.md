# Kaj

## About the app

Kaj is a personal task and plan tracker. Users will add tasks and group them in projects. They will also make plans that last one day, one month to one year, or a lifetime. Each plan has a goal, and charts show how much of it is achieved, counted by finished tasks or by a number (for example, 7 of 12 books).

## Done

- Setup: Next.js app with Tailwind CSS and HeroUI, the other packages installed, shared styles, and a simple first page
- Database and login: MongoDB, register, log in and log out with email and password, and a simple private dashboard page
- Dashboard layout: logo and icon, sidebar (a bottom bar on phones), top bar with a user menu, and empty Overview, Tasks, Plans, Projects and Settings pages
- Projects: add, edit and delete projects with a name, icon and color, and four default projects for new users
- Tasks: add, edit, tick and delete tasks with a status, priority, project, due date and note. The day a task is done is saved for the charts. A project that has tasks can't be deleted.
- Plans and goals: plans from one month to one year that count finished tasks or a number, with a percent, a status and a "Progress over time" chart. Tasks can be linked to a plan. Progress is always worked out from the tasks and amounts, never saved.
- Search and filters on the Tasks page: search in the title and note, and filter by status, priority, project and due date. The filters are kept in the page address. "Show more" shows 20 more done tasks.
- Overview: four number cards that open the right task list, the tasks for today and the late ones with a tick box, a chart of finished tasks in the last 14 days, and the active plans.
- Settings: change the name and password, or delete the account with all its data (the password is checked on the server).
- Error pages, a page for wrong addresses, the home page, the privacy page and the README. Every page was checked at 360px wide.
- Google login (step 11, part 1): "Continue with Google" on the log in and sign up pages, and "Connect Google" in Settings. The log in page asks for the email first, then shows the password box. Users without a password delete their account by typing their email, within 10 minutes of logging in.
- Daily tasks, part 1: the Daily page shows today's list with a tick box, an optional time and note, and "2 of 5 done" with a progress bar. A tick is saved for the day on the page (today or yesterday), and the count is always worked out, never saved.
- Daily tasks, part 2: the Overview page shows how many daily tasks are done today, the ones missed yesterday with a tick box, and the ones missed on the 6 days before that. A task is never missed before its start date, and all of it is worked out from the ticks.
- The Daily page looks like a notebook page, in white and blue: the times on the left, a thin line, a "now" marker in Dhaka time, and a line through done tasks. The Overview keeps its cards.
- Month calendar on the Daily page: green, amber and red days with a sign show what was done or skipped, and every past day can be opened. The day and the month are in the page address. Today can be changed, yesterday can only be ticked, and older days are read-only. All of it is worked out from the ticks, never saved.
- Bangla, stage 1: a BN / EN switch, remembered in a cookie, with Bangla digits and dates. The menu and the Daily page are in Bangla.
- Bangla, stage 2: everything else is in Bangla too, with the errors from the server and from login. Fields show our own error messages, not the browser's. Bangla digits can be typed in plans. New users get the four default projects in the language they sign up with. `node scripts/check-bangla.mjs` finds missing and unused texts.
- Plans with a checklist: the tasks of a plan are written in the new plan form (up to 50, saved with the plan in one transaction), and its page shows them as one list to tick, edit and add to. The Overview shows every plan under "Today and late". Each plan has a bar for what is done and a thin gray one for the time that has passed, with the days left.
- Daily and lifetime plans: besides one month to one year, a plan can be for one day ("Daily") or have no end date ("Lifetime", saved with endDate null). Both say "In progress" and never "Behind", because there is no planned pace to compare with.
- Demo: "Try demo" on the home and login pages opens one shared, read-only account with sample data that is new every day (`src/lib/demo-data.js`, `scripts/seed-demo.mjs`). Demo visitors see a bar with "Sign up", and can log in or sign up without logging out.
- Report, step 1 (one day): users write what they spent time on, as useful, rest or wasted time, and see it with the tasks they finished and the daily tasks of that day. The day is in the page address. One day holds at most 24 hours, and a project that has time can't be deleted.

## Rules to keep

- A new action needs the same demo check as the others, right after requireUser() and getT(): `if (isDemoUser(user)) return getDemoError(t);`
- A demo visitor's browser may only use the Better Auth paths in DEMO_PATHS (`src/lib/auth.js`). Never send the demo email or password to the browser.
- A new collection with a userId needs a place in `delete-user-data.js`, and in `demo-data.js` if the demo should show it.
- Files that `scripts/seed-demo.mjs` uses need relative imports with .js.

## Next

- Report, step 2: a month report from the same data (`timeEntries`), with sample time in the demo
- Report, step 3: a year report from the same data, with sample time in the demo
- Demo on the live site: set DEMO_EMAIL and DEMO_PASSWORD on Vercel, with the same values as in .env.local
- Go live: set BETTER_AUTH_URL, GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET on Vercel, and add the live redirect URI in the Google Cloud console
- Daily tasks, later parts: pausing
- Extras
