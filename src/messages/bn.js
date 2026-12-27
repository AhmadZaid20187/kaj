// The Bangla text. The key is the English text in the code, so when you change one,
// change the other too. Keep the {names} in curly brackets as they are.
const bn = {
  // Everywhere
  Kaj: "কাজ",
  Language: "ভাষা",
  Close: "বন্ধ করুন",
  Cancel: "বাতিল",
  Save: "সেভ করুন",
  Delete: "মুছুন",
  "Couldn't reach Kaj. Check your internet and try again.":
    "কাজ অ্যাপে যাওয়া যাচ্ছে না। ইন্টারনেট দেখে আবার চেষ্টা করুন।",

  // Menu, top bar and account menu
  Dashboard: "ড্যাশবোর্ড",
  Overview: "এক নজরে",
  Tasks: "কাজ",
  Daily: "প্রতিদিন",
  Plans: "পরিকল্পনা",
  Report: "রিপোর্ট",
  Projects: "প্রজেক্ট",
  Settings: "সেটিংস",
  Account: "অ্যাকাউন্ট",
  "Account menu, {initials}": "অ্যাকাউন্ট মেনু, {initials}",
  "Log out": "লগ আউট",
  "Logging out...": "লগ আউট হচ্ছে...",
  "You are logged out.": "আপনি লগ আউট করেছেন।",
  "Couldn't log you out. Try again.": "লগ আউট করা যায়নি। আবার চেষ্টা করুন।",

  // Daily page
  "Loading daily tasks": "প্রতিদিনের কাজ আসছে",
  "You have no daily tasks yet.": "এখনো প্রতিদিনের কোনো কাজ নেই।",
  "Daily tasks": "প্রতিদিনের কাজ",
  "Daily tasks done": "প্রতিদিনের যত কাজ হয়েছে",
  "{done} of {count} done": "{count}টির মধ্যে {done}টি হয়েছে",
  "Now:": "এখন:",
  "{title}, done": "{title}, হয়েছে",
  "Edit {title}": "{title} বদলান",
  "Delete {title}": "{title} মুছুন",
  "Done for {date}.": "{date}: হয়েছে।",
  "Not done for {date}.": "{date}: বাকি আছে।",

  "There were no daily tasks on this day.": "এই দিনে প্রতিদিনের কোনো কাজ ছিল না।",
  "You can only change today and yesterday.": "শুধু আজ আর গতকালের কাজ বদলানো যায়।",
  "Back to today": "আজকের দিনে ফিরুন",

  // Calendar of the Daily page
  "Previous month": "আগের মাস",
  "Next month": "পরের মাস",
  Sun: "রবি",
  Mon: "সোম",
  Tue: "মঙ্গল",
  Wed: "বুধ",
  Thu: "বৃহঃ",
  Fri: "শুক্র",
  Sat: "শনি",
  "{date}: {done} of {count} done": "{date}: {count}টির মধ্যে {done}টি হয়েছে",
  "All done: {count}": "সব হয়েছে: {count}",
  "Some done: {count}": "কিছু হয়েছে: {count}",
  "Skipped: {count}": "বাদ গেছে: {count}",

  // Daily task form
  "Add daily task": "প্রতিদিনের কাজ যোগ করুন",
  "New daily task": "প্রতিদিনের নতুন কাজ",
  "Edit daily task": "প্রতিদিনের কাজ বদলান",
  Title: "কাজের নাম",
  "Time (optional)": "সময় (না দিলেও চলবে)",
  "Note (optional)": "নোট (না দিলেও চলবে)",
  "Daily task added.": "প্রতিদিনের কাজ যোগ হয়েছে।",
  "Daily task saved.": "প্রতিদিনের কাজ সেভ হয়েছে।",
  "Delete this daily task?": "প্রতিদিনের এই কাজটি মুছবেন?",
  '"{title}" and the days you did it will be deleted. You can\'t undo this.':
    "“{title}” এবং যে দিনগুলোতে এটি করেছেন, সব মুছে যাবে। পরে আর ফেরত আনা যাবে না।",
  "Daily task deleted.": "প্রতিদিনের কাজ মুছে গেছে।",

  // Daily task errors
  "Enter a title.": "কাজের নাম লিখুন।",
  "Use {max} characters or fewer in the title.": "কাজের নাম {max} অক্ষরের মধ্যে লিখুন।",
  "Choose a valid time.": "সঠিক সময় দিন।",
  "Enter the note as text.": "নোটে শুধু লেখা দিন।",
  "Use {max} characters or fewer in the note.": "নোট {max} অক্ষরের মধ্যে লিখুন।",
  "This daily task is not valid.": "প্রতিদিনের এই কাজটি ঠিক নেই।",
  "This day is not valid.": "এই দিনটি ঠিক নেই।",
  "Choose done or not done.": "হয়েছে নাকি বাকি, তা বেছে নিন।",
  "This daily task no longer exists.": "প্রতিদিনের এই কাজটি আর নেই।",
  "This page shows an old day. Reload it, then try again.":
    "এই পাতায় পুরোনো দিন দেখাচ্ছে। পাতাটি আবার খুলে চেষ্টা করুন।",
  "Couldn't save the daily task. Please try again.":
    "প্রতিদিনের কাজ সেভ করা যায়নি। আবার চেষ্টা করুন।",
  "Couldn't delete the daily task. Please try again.":
    "প্রতিদিনের কাজ মোছা যায়নি। আবার চেষ্টা করুন।",

  // Used on more than one page
  Loading: "আসছে",
  Messages: "বার্তা",
  "Clear search": "খোঁজা মুছুন",
  Name: "নাম",
  Date: "তারিখ",
  Today: "আজ",
  Late: "দেরি হয়েছে",
  "Due today": "আজ শেষ তারিখ",
  "To do": "বাকি",
  Doing: "চলছে",
  Done: "হয়েছে",
  High: "বেশি",
  Medium: "মাঝারি",
  Low: "কম",
  "Finished tasks": "শেষ করা কাজ",
  "{start} to {end}": "{start} থেকে {end}",

  // Field errors
  "Fill in this field.": "এই ঘরটি পূরণ করুন।",
  "Enter a full email address, such as you@example.com.":
    "পুরো ইমেইল ঠিকানা লিখুন, যেমন you@example.com।",
  "Use {min} characters or more.": "কমপক্ষে {min} অক্ষর দিন।",
  "Use {max} characters or fewer.": "{max} অক্ষরের মধ্যে লিখুন।",
  "Choose a valid date.": "সঠিক তারিখ দিন।",
  "Choose {date} or later.": "{date} বা তার পরের তারিখ দিন।",
  "Choose {date} or earlier.": "{date} বা তার আগের তারিখ দিন।",

  // Overview page
  "Loading overview": "এক নজরে আসছে",
  "Hello, {name}": "হ্যালো, {name}",
  "Your tasks and plans at a glance.": "আপনার কাজ ও পরিকল্পনা এক নজরে।",
  "Not done yet": "এখনো বাকি",
  "Past the due date": "শেষ তারিখ পার হয়েছে",
  "Done in 7 days": "৭ দিনে হয়েছে",
  "Same as the 7 days before": "আগের ৭ দিনের সমান",
  "{count} more than the 7 days before": "আগের ৭ দিনের চেয়ে {count}টি বেশি",
  "{count} fewer than the 7 days before": "আগের ৭ দিনের চেয়ে {count}টি কম",
  "All open": "মোট বাকি",
  "To do and Doing": "বাকি ও চলছে",
  "Open Daily": "প্রতিদিন খুলুন",
  "Add your first daily task": "প্রতিদিনের প্রথম কাজ যোগ করুন",
  "Not done yesterday": "গতকাল হয়নি",
  "Not done on earlier days": "আগের দিনগুলোতে হয়নি",
  "Today and late": "আজকের ও দেরি হওয়া কাজ",
  "See all {count}": "সব দেখুন ({count}টি)",
  "Nothing is due today.": "আজ শেষ করার মতো কিছু নেই।",
  "You have no tasks yet.": "এখনো কোনো কাজ নেই।",
  "Add your first task": "প্রথম কাজ যোগ করুন",
  "Finished tasks, last 14 days": "শেষ করা কাজ, গত ১৪ দিন",
  "Finished tasks by day": "কোন দিন কত কাজ শেষ হয়েছে",
  "1 task": "১টি কাজ",
  "{count} tasks": "{count}টি কাজ",
  "No finished tasks in these 14 days. Tick a task and it will show here.":
    "এই ১৪ দিনে কোনো কাজ শেষ হয়নি। কাজে টিক দিলে এখানে দেখা যাবে।",
  "Open Plans": "পরিকল্পনা খুলুন",
  "You have no plans yet.": "এখনো কোনো পরিকল্পনা নেই।",
  "Add your first plan": "প্রথম পরিকল্পনা যোগ করুন",

  // Tasks page
  "Loading tasks": "কাজ আসছে",
  "Everything you need to do.": "আপনার যা যা করতে হবে।",
  Search: "খুঁজুন",
  "Title or note": "কাজের নাম বা নোট",
  All: "সব",
  Status: "অবস্থা",
  Priority: "গুরুত্ব",
  Due: "শেষ তারিখ",
  "Next 7 days": "আগামী ৭ দিন",
  "No due date": "শেষ তারিখ নেই",
  "Clear filters": "ফিল্টার মুছুন",
  Open: "বাকি আছে",
  "No open tasks.": "কোনো কাজ বাকি নেই।",
  "No done tasks yet.": "এখনো কোনো কাজ হয়নি।",
  "No tasks yet": "এখনো কোনো কাজ নেই",
  "Add your first task to see it here.": "প্রথম কাজ যোগ করলে এখানে দেখা যাবে।",
  "No results": "কিছু পাওয়া যায়নি",
  "No tasks match these filters. Try changing or clearing them.":
    "এই ফিল্টারে কোনো কাজ মেলেনি। ফিল্টার বদলে বা মুছে দেখুন।",
  "Only the latest {count} are shown.": "শুধু শেষের {count}টি দেখানো হচ্ছে।",
  "Show more": "আরও দেখুন",
  "Due {date}": "শেষ তারিখ {date}",
  "Late, due {date}": "দেরি হয়েছে, শেষ তারিখ {date}",
  "Done {date}": "{date} হয়েছে",
  "{priority} priority": "গুরুত্ব {priority}",
  "Plan: {title}": "পরিকল্পনা: {title}",
  "Task done.": "কাজ হয়েছে।",
  "Task opened again.": "কাজ আবার বাকি রাখা হয়েছে।",

  // Task form
  "Add task": "কাজ যোগ করুন",
  "New task": "নতুন কাজ",
  "Edit task": "কাজ বদলান",
  Project: "প্রজেক্ট",
  "No project": "প্রজেক্ট নেই",
  Plan: "পরিকল্পনা",
  "No plan": "পরিকল্পনা নেই",
  "Due date (optional)": "শেষ তারিখ (না দিলেও চলবে)",
  "Task added.": "কাজ যোগ হয়েছে।",
  "Task saved.": "কাজ সেভ হয়েছে।",
  "Delete this task?": "এই কাজটি মুছবেন?",
  '"{title}" will be deleted. You can\'t undo this.':
    "“{title}” মুছে যাবে। পরে আর ফেরত আনা যাবে না।",
  "Task deleted.": "কাজ মুছে গেছে।",

  // Task errors
  "This task is not valid.": "এই কাজটি ঠিক নেই।",
  "Choose a status.": "অবস্থা বেছে নিন।",
  "Choose a priority.": "গুরুত্ব বেছে নিন।",
  "Choose a project.": "প্রজেক্ট বেছে নিন।",
  "Choose a plan.": "পরিকল্পনা বেছে নিন।",
  "Choose one of your projects.": "আপনার প্রজেক্ট থেকে একটি বেছে নিন।",
  "Choose one of your plans that counts finished tasks.":
    "শেষ করা কাজ গোনে, আপনার এমন একটি পরিকল্পনা বেছে নিন।",
  "This task no longer exists.": "এই কাজটি আর নেই।",
  "Couldn't save the task. Please try again.": "কাজ সেভ করা যায়নি। আবার চেষ্টা করুন।",
  "Couldn't delete the task. Please try again.": "কাজ মোছা যায়নি। আবার চেষ্টা করুন।",

  // Plans page
  "Loading plans": "পরিকল্পনা আসছে",
  "Your goals for the next months.": "আগামী মাসগুলোর লক্ষ্য।",
  "No plans yet": "এখনো কোনো পরিকল্পনা নেই",
  "Add a goal for one day, for some months, or for a lifetime.":
    "এক দিন, কয়েক মাস বা আজীবনের জন্য একটি লক্ষ্য যোগ করুন।",
  "{done} of {target} {unit}": "{target} {unit}-এর মধ্যে {done}",
  "{done} of 1 task done": "১টি কাজের মধ্যে {done}টি হয়েছে",
  "{done} of {target} tasks done": "{target}টি কাজের মধ্যে {done}টি হয়েছে",
  "Progress of {title}": "{title}: কতটা হয়েছে",
  "Time passed, {count} days left": "সময় গেছে, আর {count} দিন আছে",
  "Time passed, last day": "সময় গেছে, আজ শেষ দিন",
  "Time passed of {title}": "{title}: কতটা সময় গেছে",
  Achieved: "লক্ষ্য পূরণ হয়েছে",
  "In progress": "চলছে",
  "On track": "ঠিকমতো চলছে",
  Behind: "পিছিয়ে আছে",
  "Not started": "শুরু হয়নি",
  Ended: "সময় শেষ",
  "Add tasks to this plan": "এই পরিকল্পনায় কাজ যোগ করুন",

  // Plan form
  "Add plan": "পরিকল্পনা যোগ করুন",
  "New plan": "নতুন পরিকল্পনা",
  "Edit plan": "পরিকল্পনা বদলান",
  Goal: "লক্ষ্য",
  "Read 12 books": "১২টি বই পড়া",
  "Count progress by": "কী দিয়ে গুনবেন",
  "A number": "একটি সংখ্যা",
  "Write the tasks below. Each one you finish counts.":
    "নিচে কাজগুলো লিখুন। প্রতিটি শেষ করা কাজ গোনা হবে।",
  "Task {number}": "কাজ {number}",
  "Task {number}, done": "কাজ {number}, হয়েছে",
  "Remove task {number}": "কাজ {number} বাদ দিন",
  "That is the most: {max} tasks. You can add more on the plan's page.":
    "এখানে সর্বোচ্চ {max}টি কাজ লেখা যায়। পরিকল্পনার পাতায় আরও যোগ করতে পারবেন।",
  "Add amounts, such as 3 books, until you reach your number.":
    "যতটা করবেন ততটা যোগ করুন, যেমন ৩ বই, যতক্ষণ না আপনার সংখ্যায় পৌঁছান।",
  "You can't change this later.": "এটি পরে বদলানো যাবে না।",
  "Number to reach": "কত পর্যন্ত যাবেন",
  "What you count": "কী গুনবেন",
  books: "বই",
  "Start date": "শুরুর তারিখ",
  "End date": "শেষের তারিখ",
  "Daily|plan": "দৈনিক",
  Lifetime: "আজীবন",
  "Lifetime, from {date}": "আজীবন, {date} থেকে",
  "This plan is for one day.": "এই পরিকল্পনা এক দিনের।",
  "This plan has no end date.": "এই পরিকল্পনার শেষের তারিখ নেই।",
  "Set the end date": "শেষের তারিখ ঠিক করুন",
  "1 month": "১ মাস",
  "3 months": "৩ মাস",
  "6 months": "৬ মাস",
  "1 year": "১ বছর",
  "Plan added.": "পরিকল্পনা যোগ হয়েছে।",
  "Plan saved.": "পরিকল্পনা সেভ হয়েছে।",
  "Delete this plan?": "এই পরিকল্পনাটি মুছবেন?",
  '"{title}" will be deleted with all its amounts. You can\'t undo this.':
    "“{title}” এবং এতে যোগ করা সব পরিমাণ মুছে যাবে। পরে আর ফেরত আনা যাবে না।",
  '"{title}" will be deleted. Its tasks will stay. You can\'t undo this.':
    "“{title}” মুছে যাবে। এর কাজগুলো থাকবে। পরে আর ফেরত আনা যাবে না।",
  "Plan deleted.": "পরিকল্পনা মুছে গেছে।",

  // Page of one plan
  "Tasks, {done} of {count} done": "কাজ, {count}টির মধ্যে {done}টি হয়েছে",
  "Write a task and press Enter": "কাজ লিখে Enter চাপুন",
  "Not saved": "সেভ হয়নি",
  "Try again: {title}": "আবার চেষ্টা করুন: {title}",
  "Loading plan": "পরিকল্পনা আসছে",
  "All plans": "সব পরিকল্পনা",
  "Plan not found": "পরিকল্পনা পাওয়া যায়নি",
  "This plan doesn't exist, or it was deleted.": "এই পরিকল্পনাটি নেই, অথবা মুছে ফেলা হয়েছে।",
  "Progress over time": "সময়ের সাথে কতটা হয়েছে",
  "Achieved|chart": "যতটা হয়েছে",
  Planned: "যতটা হওয়ার কথা",
  "Not yet": "এখনো না",
  "Before the start": "শুরুর আগে",
  "How many {unit}": "কত {unit}",
  Add: "যোগ করুন",
  "Added.": "যোগ হয়েছে।",
  "You can add {unit} from {date}.": "{date} থেকে {unit} যোগ করতে পারবেন।",
  "What you did": "যা করেছেন",
  "Delete {amount}, {date}": "{amount}, {date} মুছুন",
  "Delete this amount?": "এই পরিমাণটি মুছবেন?",
  "{amount} on {date} will be deleted. You can't undo this.":
    "{date} তারিখের {amount} মুছে যাবে। পরে আর ফেরত আনা যাবে না।",
  "Amount deleted.": "পরিমাণ মুছে গেছে।",

  // Plan errors
  "This plan is not valid.": "এই পরিকল্পনাটি ঠিক নেই।",
  "This entry is not valid.": "এই পরিমাণটি ঠিক নেই।",
  "Choose how to count progress.": "কী দিয়ে গুনবেন, তা বেছে নিন।",
  "Enter a goal.": "লক্ষ্য লিখুন।",
  "Use {max} characters or fewer in the goal.": "লক্ষ্য {max} অক্ষরের মধ্যে লিখুন।",
  "Choose a valid start date.": "শুরুর তারিখ সঠিকভাবে দিন।",
  "Choose a valid end date.": "শেষের তারিখ সঠিকভাবে দিন।",
  "The end date can't be before the start date.": "শেষের তারিখ শুরুর তারিখের আগে হতে পারে না।",
  "A plan must last one day or at least one month. Choose {date} or later as the end date.":
    "পরিকল্পনা এক দিনের বা কমপক্ষে এক মাসের হতে হবে। শেষের তারিখ {date} বা তার পরে দিন।",
  "A plan can't be longer than one year. Choose {date} or earlier as the end date.":
    "পরিকল্পনা এক বছরের বেশি হতে পারে না। শেষের তারিখ {date} বা তার আগে দিন।",
  "Enter the number to reach, as a whole number above 0.":
    "কত পর্যন্ত যাবেন, তা ০-এর চেয়ে বড় পূর্ণ সংখ্যায় লিখুন।",
  "Enter what you count, such as books.": "কী গুনবেন তা লিখুন, যেমন বই।",
  "Use {max} characters or fewer for what you count.":
    "কী গুনবেন তা {max} অক্ষরের মধ্যে লিখুন।",
  "Enter a whole number above 0.": "০-এর চেয়ে বড় পূর্ণ সংখ্যা লিখুন।",
  "The date can't be in the future.": "আজকের পরের তারিখ দেওয়া যাবে না।",
  "Choose {date} or a later date.": "{date} বা তার পরের তারিখ দিন।",
  "Choose a date from {start} to {end}.": "{start} থেকে {end}-এর মধ্যে তারিখ দিন।",
  "1 amount you added is outside these dates. Choose other dates, or delete it first.":
    "আপনার যোগ করা ১টি পরিমাণ এই তারিখের বাইরে। অন্য তারিখ দিন, অথবা আগে সেটি মুছুন।",
  "{count} amounts you added are outside these dates. Choose other dates, or delete them first.":
    "আপনার যোগ করা {count}টি পরিমাণ এই তারিখের বাইরে। অন্য তারিখ দিন, অথবা আগে সেগুলো মুছুন।",
  "The tasks are not valid.": "কাজগুলো ঠিক নেই।",
  "Add {max} tasks or fewer.": "{max}টি বা তার কম কাজ যোগ করুন।",
  "This plan no longer exists.": "এই পরিকল্পনাটি আর নেই।",
  "Couldn't save the plan. Please try again.": "পরিকল্পনা সেভ করা যায়নি। আবার চেষ্টা করুন।",
  "Couldn't delete the plan. Please try again.": "পরিকল্পনা মোছা যায়নি। আবার চেষ্টা করুন।",
  "Couldn't add this. Please try again.": "যোগ করা যায়নি। আবার চেষ্টা করুন।",
  "Couldn't delete this. Please try again.": "মোছা যায়নি। আবার চেষ্টা করুন।",

  // Projects page and form
  "Loading projects": "প্রজেক্ট আসছে",
  "Groups for your tasks.": "আপনার কাজ গুছিয়ে রাখার জায়গা।",
  "No projects yet": "এখনো কোনো প্রজেক্ট নেই",
  "Add one to group your tasks.": "কাজ গুছিয়ে রাখতে একটি যোগ করুন।",
  "Add project": "প্রজেক্ট যোগ করুন",
  "New project": "নতুন প্রজেক্ট",
  "Edit project": "প্রজেক্ট বদলান",
  Icon: "আইকন",
  Color: "রং",
  "Project added.": "প্রজেক্ট যোগ হয়েছে।",
  "Project saved.": "প্রজেক্ট সেভ হয়েছে।",
  "Delete {title}?": "{title} মুছবেন?",
  "This project will be deleted. You can't undo this.":
    "এই প্রজেক্টটি মুছে যাবে। পরে আর ফেরত আনা যাবে না।",
  "Project deleted.": "প্রজেক্ট মুছে গেছে।",

  // Report page and time entries
  "Loading report": "রিপোর্ট আসছে",
  "What you did in one day.": "এক দিনে যা যা করেছেন।",
  Day: "দিন",
  "Day before": "আগের দিন",
  "Day after": "পরের দিন",
  "No tasks finished on this day.": "এই দিনে কোনো কাজ শেষ হয়নি।",
  "Daily tasks, {done} of {count} done": "প্রতিদিনের কাজ, {count}টির মধ্যে {done}টি হয়েছে",
  "Not done": "হয়নি",
  Time: "সময়",
  "Add time": "সময় যোগ করুন",
  "No time added for this day.": "এই দিনে কোনো সময় যোগ করা হয়নি।",
  "New time": "নতুন সময়",
  "Edit time": "সময় বদলান",
  "What did you do?": "কী করেছেন?",
  Hours: "ঘণ্টা",
  Minutes: "মিনিট",
  "Enter a whole number.": "পূর্ণ সংখ্যা লিখুন।",
  "Set the time": "সময় ঠিক করুন",
  "Type of time": "কেমন সময়",
  "Time added.": "সময় যোগ হয়েছে।",
  "Time saved.": "সময় সেভ হয়েছে।",
  "Delete this time?": "এই সময়টি মুছবেন?",
  "Time deleted.": "সময় মুছে গেছে।",
  Useful: "কাজে লেগেছে",
  Rest: "বিশ্রাম",
  Wasted: "নষ্ট হয়েছে",
  "{hours} h": "{hours} ঘণ্টা",
  "{minutes} min": "{minutes} মিনিট",
  "This time entry is not valid.": "সময়ের এই হিসাবটি ঠিক নেই।",
  "Enter what you did.": "কী করেছেন, তা লিখুন।",
  "Use {max} characters or fewer for what you did.": "কী করেছেন, তা {max} অক্ষরের মধ্যে লিখুন।",
  "Enter the time in whole hours and minutes.": "সময় পূর্ণ সংখ্যায় ঘণ্টা ও মিনিটে লিখুন।",
  "Enter a time of at least 1 minute.": "কমপক্ষে ১ মিনিট সময় দিন।",
  "Enter 24 hours or less.": "২৪ ঘণ্টা বা তার কম দিন।",
  "Choose a type of time.": "কেমন সময়, তা বেছে নিন।",
  "Only useful time can have a project.": "শুধু কাজে লাগা সময়ে প্রজেক্ট দেওয়া যায়।",
  "Couldn't save the time. Please try again.": "সময় সেভ করা যায়নি। আবার চেষ্টা করুন।",
  "This time entry no longer exists.": "সময়ের এই হিসাবটি আর নেই।",
  "This day already has 24 hours.": "এই দিনে ২৪ ঘণ্টা পূর্ণ হয়ে গেছে।",
  "A day has 24 hours. You can still add {time}.":
    "এক দিনে ২৪ ঘণ্টা। আর {time} যোগ করতে পারবেন।",
  "A day has 24 hours. This can be {time} at most.":
    "এক দিনে ২৪ ঘণ্টা। এটি সর্বোচ্চ {time} হতে পারে।",
  "Couldn't delete the time entry. Please try again.":
    "সময়ের হিসাবটি মোছা যায়নি। আবার চেষ্টা করুন।",
  "This project has 1 time entry, so it can't be deleted. Change or delete it in the report first.":
    "এই প্রজেক্টে সময়ের ১টি হিসাব আছে, তাই মোছা যাবে না। আগে রিপোর্টে সেটি বদলান বা মুছুন।",
  "This project has {count} time entries, so it can't be deleted. Change or delete them in the report first.":
    "এই প্রজেক্টে সময়ের {count}টি হিসাব আছে, তাই মোছা যাবে না। আগে রিপোর্টে সেগুলো বদলান বা মুছুন।",

  // The icons and colors of projects
  study: "পড়াশোনা",
  work: "অফিস",
  home: "বাড়ি",
  health: "স্বাস্থ্য",
  fitness: "ব্যায়াম",
  code: "কোড",
  book: "বই",
  travel: "ভ্রমণ",
  shopping: "কেনাকাটা",
  savings: "সঞ্চয়",
  idea: "আইডিয়া",
  other: "অন্যান্য",
  red: "লাল",
  orange: "কমলা",
  amber: "হলুদ",
  green: "সবুজ",
  teal: "নীলচে সবুজ",
  sky: "আকাশি",
  blue: "নীল",
  violet: "বেগুনি",
  pink: "গোলাপি",
  gray: "ধূসর",

  // Project errors
  "This project is not valid.": "এই প্রজেক্টটি ঠিক নেই।",
  "Enter a name.": "নাম লিখুন।",
  "Choose an icon.": "আইকন বেছে নিন।",
  "Choose a color.": "রং বেছে নিন।",
  'You already have a project called "{name}". Choose another name.':
    "“{name}” নামে আপনার একটি প্রজেক্ট আছে। অন্য নাম দিন।",
  "This project no longer exists.": "এই প্রজেক্টটি আর নেই।",
  "This project has 1 task, so it can't be deleted. Move it to another project or delete it first.":
    "এই প্রজেক্টে ১টি কাজ আছে, তাই মোছা যাবে না। আগে কাজটি অন্য প্রজেক্টে নিন বা মুছুন।",
  "This project has {count} tasks, so it can't be deleted. Move them to another project or delete them first.":
    "এই প্রজেক্টে {count}টি কাজ আছে, তাই মোছা যাবে না। আগে কাজগুলো অন্য প্রজেক্টে নিন বা মুছুন।",
  "Couldn't save the project. Please try again.": "প্রজেক্ট সেভ করা যায়নি। আবার চেষ্টা করুন।",
  "Couldn't delete the project. Please try again.": "প্রজেক্ট মোছা যায়নি। আবার চেষ্টা করুন।",

  // Settings page
  "Loading settings": "সেটিংস আসছে",
  "Your name, password and account.": "আপনার নাম, পাসওয়ার্ড ও অ্যাকাউন্ট।",
  Profile: "প্রোফাইল",
  "Save name": "নাম সেভ করুন",
  "Name saved.": "নাম সেভ হয়েছে।",
  "Enter your name.": "আপনার নাম লিখুন।",
  "Changing it logs you out on your other devices.":
    "এটি বদলালে আপনার অন্য ডিভাইসগুলো থেকে লগ আউট হয়ে যাবে।",
  "You log in with Google, so you have no password.":
    "আপনি Google দিয়ে লগ ইন করেন, তাই আপনার পাসওয়ার্ড নেই।",
  "Current password": "এখনকার পাসওয়ার্ড",
  "New password": "নতুন পাসওয়ার্ড",
  "New password again": "নতুন পাসওয়ার্ড আবার লিখুন",
  "The new passwords don't match.": "নতুন পাসওয়ার্ড দুটি মেলেনি।",
  "Change password": "পাসওয়ার্ড বদলান",
  "Password changed.": "পাসওয়ার্ড বদলানো হয়েছে।",
  "Connected. You can log in with Google.": "যুক্ত আছে। আপনি Google দিয়ে লগ ইন করতে পারবেন।",
  "Connect the Google account that has the same email, to log in with it too.":
    "একই ইমেইলের Google অ্যাকাউন্ট যুক্ত করুন, তাহলে সেটি দিয়েও লগ ইন করতে পারবেন।",
  "Connect Google": "Google যুক্ত করুন",
  "Delete account": "অ্যাকাউন্ট মুছুন",
  "Deletes your account, tasks, daily tasks, plans, time entries and projects for good.":
    "আপনার অ্যাকাউন্ট, কাজ, প্রতিদিনের কাজ, পরিকল্পনা, সময়ের হিসাব ও প্রজেক্ট চিরদিনের জন্য মুছে যাবে।",
  "Delete your account?": "আপনার অ্যাকাউন্ট মুছবেন?",
  "This deletes the account {email} with all its tasks, daily tasks, plans, progress, time entries and projects. You can't undo this.":
    "{email} অ্যাকাউন্টটি এর সব কাজ, প্রতিদিনের কাজ, পরিকল্পনা, অগ্রগতি, সময়ের হিসাব ও প্রজেক্টসহ মুছে যাবে। পরে আর ফেরত আনা যাবে না।",
  "Your password": "আপনার পাসওয়ার্ড",
  "Type your email to confirm": "নিশ্চিত করতে আপনার ইমেইল লিখুন",
  "Yes, delete my account and all my data": "হ্যাঁ, আমার অ্যাকাউন্ট ও সব তথ্য মুছুন",
  "Log in again with Google": "Google দিয়ে আবার লগ ইন করুন",
  "Your account was deleted.": "আপনার অ্যাকাউন্ট মুছে গেছে।",

  // Login and register
  "Log in": "লগ ইন",
  "Create account": "অ্যাকাউন্ট খুলুন",
  "Set up your Kaj account.": "আপনার কাজ অ্যাকাউন্ট তৈরি করুন।",
  "Already have an account?": "অ্যাকাউন্ট আছে?",
  "Welcome back.": "আবার স্বাগতম।",
  "New to Kaj?": "কাজ অ্যাপে নতুন?",
  "Create an account": "অ্যাকাউন্ট খুলুন",
  "Continue with Google": "Google দিয়ে চালিয়ে যান",
  or: "অথবা",
  Email: "ইমেইল",
  Password: "পাসওয়ার্ড",
  "At least {min} characters": "কমপক্ষে {min} অক্ষর",
  Continue: "পরের ধাপ",
  "See what Kaj saves in {link}": "কাজ কী কী সেভ করে, দেখুন: {link}",
  "Account created.": "অ্যাকাউন্ট খোলা হয়েছে।",
  "You are logged in.": "আপনি লগ ইন করেছেন।",

  // Login and account errors
  "Wrong email or password.": "ইমেইল বা পাসওয়ার্ড ভুল।",
  "Your current password is wrong.": "এখনকার পাসওয়ার্ড ভুল।",
  "Enter your password.": "আপনার পাসওয়ার্ড লিখুন।",
  "Enter a name with {max} characters or fewer.": "{max} অক্ষরের মধ্যে একটি নাম লিখুন।",
  "Type the email address of this account.": "এই অ্যাকাউন্টের ইমেইল লিখুন।",
  "An account with this email already exists. Log in instead.":
    "এই ইমেইলে আগেই একটি অ্যাকাউন্ট আছে। লগ ইন করুন।",
  "You logged in more than {minutes} minutes ago. Log in again, then delete your account.":
    "আপনি {minutes} মিনিটের বেশি আগে লগ ইন করেছেন। আবার লগ ইন করে অ্যাকাউন্ট মুছুন।",
  "This is a read-only demo. Sign up to add your own tasks.":
    "এই ডেমো শুধু দেখার জন্য। নিজের কাজ যোগ করতে অ্যাকাউন্ট খুলুন।",
  "The demo isn't available right now. Please try again later.":
    "ডেমো এখন খোলা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",
  "Try demo": "ডেমো দেখুন",
  Demo: "ডেমো",
  "Sample data, only to look at": "নমুনা তথ্য, শুধু দেখার জন্য",
  "Shared demo account": "সবার জন্য ডেমো অ্যাকাউন্ট",
  "You are logged out. Log in and try again.":
    "আপনি লগ আউট হয়ে গেছেন। লগ ইন করে আবার চেষ্টা করুন।",
  "Too many tries. Wait a moment and try again.":
    "অনেকবার চেষ্টা করা হয়েছে। একটু অপেক্ষা করে আবার চেষ্টা করুন।",
  "Something went wrong. Please try again.": "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।",
  "This email already has a password. Log in with it, then connect Google in Settings.":
    "এই ইমেইলের একটি পাসওয়ার্ড আছে। সেটি দিয়ে লগ ইন করে সেটিংস থেকে Google যুক্ত করুন।",
  "Google login was cancelled.": "Google দিয়ে লগ ইন বাতিল হয়েছে।",
  "Choose the Google account that has the same email as your Kaj account.":
    "কাজ অ্যাকাউন্টের ইমেইলের সাথে মেলে, এমন Google অ্যাকাউন্ট বেছে নিন।",
  "That Google account is already connected to another Kaj account.":
    "এই Google অ্যাকাউন্টটি অন্য একটি কাজ অ্যাকাউন্টে যুক্ত আছে।",
  "Google login didn't work. Please try again.":
    "Google দিয়ে লগ ইন করা যায়নি। আবার চেষ্টা করুন।",

  // Home page
  "Kaj: finish your tasks, reach your goals": "কাজ: কাজ শেষ করুন, লক্ষ্যে পৌঁছান",
  "Kaj is a personal task and plan tracker. Keep your tasks, projects, plans and goals in one place.":
    "কাজ আপনার নিজের কাজ ও পরিকল্পনার হিসাব রাখে। কাজ, প্রজেক্ট, পরিকল্পনা ও লক্ষ্য সব এক জায়গায় রাখুন।",
  "Finish your tasks. Reach your goals.": "কাজ শেষ করুন। লক্ষ্যে পৌঁছান।",
  "Kaj keeps your tasks, plans and goals in one place.":
    "আপনার কাজ, পরিকল্পনা ও লক্ষ্য সব এক জায়গায়।",
  "Go to dashboard": "ড্যাশবোর্ডে যান",
  "Sign up": "অ্যাকাউন্ট খুলুন",
  "What you can do": "যা যা করতে পারবেন",
  "Tasks and projects": "কাজ ও প্রজেক্ট",
  "Give each task a due date and priority, group tasks in projects, then search and filter them.":
    "কাজের শেষ তারিখ ও গুরুত্ব ঠিক করুন, প্রজেক্টে গুছিয়ে রাখুন, তারপর সহজে খুঁজে নিন।",
  "Plans and goals": "পরিকল্পনা ও লক্ষ্য",
  "Set a goal with a start and end date, and see if you are on track or behind.":
    "শুরু ও শেষের তারিখ দিয়ে লক্ষ্য ঠিক করুন। ঠিকমতো চলছে নাকি পিছিয়ে আছে, দেখে নিন।",
  "Clear charts": "সহজ চার্ট",
  "See the tasks you finished in the last 14 days, and the progress of each plan.":
    "গত ১৪ দিনে কত কাজ শেষ করেছেন আর কোন পরিকল্পনা কতটা এগিয়েছে, দেখুন।",

  // Error pages
  "Something went wrong": "কিছু একটা সমস্যা হয়েছে",
  "This page couldn't be loaded. Check your internet and try again. Your saved data is not affected.":
    "পাতাটি খোলা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন। আপনার সেভ করা তথ্য ঠিক আছে।",
  "Try again": "আবার চেষ্টা করুন",
  "Go to overview": "এক নজরে পাতায় যান",
  "Go to home page": "প্রথম পাতায় যান",
  "Page not found": "পাতাটি পাওয়া যায়নি",
  "This page doesn't exist, or it was moved.": "এই পাতাটি নেই, অথবা সরানো হয়েছে।",

  // Privacy page
  Privacy: "গোপনীয়তা",
  "What Kaj saves about you, where it is kept and how to delete it.":
    "কাজ আপনার কী কী তথ্য সেভ করে, কোথায় রাখে এবং কীভাবে তা মুছবেন।",
  "Last updated 27 December 2026": "শেষ বদল ২৭ ডিসেম্বর ২০২৬",
  "Kaj saves what it needs to run your account and show you your tasks and plans. It has no ads and no visitor tracking, and it doesn't sell your data.":
    "আপনার অ্যাকাউন্ট চালাতে এবং কাজ ও পরিকল্পনা দেখাতে যা লাগে, কাজ অ্যাপ তা সেভ করে। এখানে কোনো বিজ্ঞাপন নেই, কে কী দেখছে তার ওপর নজর রাখা হয় না, আর আপনার তথ্য বিক্রি করা হয় না।",
  "What is saved": "যা সেভ হয়",
  "Your account:": "আপনার অ্যাকাউন্ট:",
  "your name, your email address, when you signed up, and your password, if you have one. The password is saved scrambled (hashed), so nobody can read it, not even us.":
    "আপনার নাম, ইমেইল, কবে অ্যাকাউন্ট খুলেছেন, এবং পাসওয়ার্ড থাকলে সেটি। পাসওয়ার্ড এলোমেলো করে (hash করে) রাখা হয়, তাই কেউ পড়তে পারে না, আমরাও না।",
  "From Google:": "Google থেকে:",
  "if you continue with Google or connect it, Google shares your name, email address, the address of your profile picture and the ID of your Google account. Kaj saves these with the login tokens that Google gives. It can't see your Google password, your emails or your contacts.":
    "Google দিয়ে লগ ইন করলে বা Google যুক্ত করলে Google আপনার নাম, ইমেইল, প্রোফাইল ছবির ঠিকানা এবং Google অ্যাকাউন্টের আইডি দেয়। Google-এর দেওয়া লগ ইন টোকেনের সাথে কাজ অ্যাপ এগুলো সেভ করে। আপনার Google পাসওয়ার্ড, ইমেইলের লেখা বা কন্টাক্ট দেখতে পারে না।",
  "Your tasks:": "আপনার কাজ:",
  "the title, note, status, priority, project, plan and due date, and the days you added and finished them.":
    "কাজের নাম, নোট, অবস্থা, গুরুত্ব, প্রজেক্ট, পরিকল্পনা ও শেষ তারিখ, এবং কবে যোগ করেছেন ও কবে শেষ করেছেন।",
  "Your daily tasks:": "আপনার প্রতিদিনের কাজ:",
  "the title, note and time, the day you added them, and each day you ticked them.":
    "কাজের নাম, নোট ও সময়, কবে যোগ করেছেন, এবং কোন কোন দিন টিক দিয়েছেন।",
  "Your projects:": "আপনার প্রজেক্ট:",
  "the name, icon and color. New accounts start with a few.":
    "নাম, আইকন ও রং। নতুন অ্যাকাউন্টে শুরুতেই কয়েকটি থাকে।",
  "Your plans:": "আপনার পরিকল্পনা:",
  "the goal, note, type, target, unit, and start and end dates.":
    "লক্ষ্য, নোট, কী দিয়ে গুনবেন, কত পর্যন্ত যাবেন, কী গুনবেন, এবং শুরু ও শেষের তারিখ।",
  "Your progress entries:": "আপনার অগ্রগতি:",
  "the amount and date of each one you add to a plan.":
    "পরিকল্পনায় যা যা যোগ করেন, তার পরিমাণ ও তারিখ।",
  "Your time entries:": "আপনার সময়ের হিসাব:",
  "what you did, for how long, the type, project and day, and when you added it.":
    "কী করেছেন, কতক্ষণ, কেমন সময়, প্রজেক্ট ও দিন, এবং কখন যোগ করেছেন।",
  "Your logins:": "আপনার লগ ইন:",
  "for each login, the time, your IP address and the type of browser and device.":
    "প্রতিবার লগ ইনের সময়, আপনার আইপি ঠিকানা, এবং ব্রাউজার ও ডিভাইসের ধরন।",
  "Demo visits:": "ডেমো দেখা:",
  "opening the demo is saved as a login to the shared demo account, with your IP address and type of browser. Other demo visitors can't see it.":
    "ডেমো খুললে সবার জন্য রাখা ডেমো অ্যাকাউন্টে একটি লগ ইন হিসেবে তা সেভ হয়, সাথে আপনার IP ঠিকানা ও ব্রাউজারের ধরন থাকে। ডেমোর অন্য দর্শকেরা তা দেখতে পান না।",
  "Tries:": "চেষ্টার সংখ্যা:",
  "a short count of requests from an IP address, for example when logging in. It stops people from guessing passwords.":
    "একটি আইপি ঠিকানা থেকে অল্প সময়ে কতবার চেষ্টা হয়েছে, যেমন লগ ইনের সময়। এতে কেউ আন্দাজে পাসওয়ার্ড বের করতে পারে না।",
  "Please don't write passwords or card numbers in your tasks, plans, time entries or notes.":
    "কাজ, পরিকল্পনা, সময়ের হিসাব বা নোটে পাসওয়ার্ড বা কার্ডের নম্বর লিখবেন না।",
  "In your browser": "আপনার ব্রাউজারে",
  "Kaj uses one cookie to keep you logged in. While you log in with Google, another one protects that login. It ends after a few minutes. If you choose BN or EN, the cookie kaj-language remembers your language for one year. You are logged out if you don't use Kaj for about 7 days. When you log in or out, or change your account, a small entry in your browser's storage tells your other open Kaj tabs. It holds no name, email, tasks, plans or time entries.":
    "আপনাকে লগ ইন রাখতে কাজ অ্যাপ একটি কুকি ব্যবহার করে। Google দিয়ে লগ ইনের সময় আরেকটি কুকি সেই লগ ইন নিরাপদ রাখে, যা কয়েক মিনিট পরে শেষ হয়ে যায়। আপনি BN বা EN বেছে নিলে kaj-language নামের কুকি এক বছর আপনার ভাষা মনে রাখে। প্রায় ৭ দিন কাজ অ্যাপ ব্যবহার না করলে আপনি লগ আউট হয়ে যাবেন। লগ ইন বা লগ আউট করলে, অথবা অ্যাকাউন্টে কিছু বদলালে, ব্রাউজারে রাখা একটি ছোট তথ্য আপনার খোলা অন্য ট্যাবগুলোকে তা জানায়। এতে কোনো নাম, ইমেইল, কাজ, পরিকল্পনা বা সময়ের হিসাব থাকে না।",
  "Services Kaj uses": "কাজ যেসব সেবা ব্যবহার করে",
  '{link} is the database. Everything listed under "What is saved" is kept there.':
    "{link} হলো ডেটাবেস। “যা সেভ হয়” অংশে যা লেখা আছে, সব সেখানে রাখা হয়।",
  "{link} hosts the website. Every visit goes through it, so it handles your IP address and the data you send.":
    "{link} ওয়েবসাইটটি চালায়। প্রতিবার আপনি এলে তা এর মধ্য দিয়ে যায়, তাই আপনার আইপি ঠিকানা ও পাঠানো তথ্য এর হাত দিয়ে যায়।",
  "{link} is used only if you choose to log in with it. It then knows that you use Kaj.":
    "{link} শুধু তখনই ব্যবহার হয়, যখন আপনি এটি দিয়ে লগ ইন করেন। তখন Google জানতে পারে যে আপনি কাজ ব্যবহার করেন।",
  "Your data is not sent to any other company.": "আপনার তথ্য আর কোনো কোম্পানির কাছে পাঠানো হয় না।",
  "Who can see your data": "আপনার তথ্য কে দেখতে পারে",
  "Other users can't see your data. The person who runs Kaj can open the database, and could see your name, email, tasks, daily tasks, projects, plans, progress entries, time entries and logins there.":
    "অন্য ব্যবহারকারীরা আপনার তথ্য দেখতে পারেন না। যিনি কাজ অ্যাপ চালান, তিনি ডেটাবেস খুলতে পারেন এবং সেখানে আপনার নাম, ইমেইল, কাজ, প্রতিদিনের কাজ, প্রজেক্ট, পরিকল্পনা, অগ্রগতি, সময়ের হিসাব ও লগ ইনের তথ্য দেখতে পারেন।",
  "Changing and deleting your data": "আপনার তথ্য বদলানো ও মোছা",
  "You can change or delete tasks, daily tasks, projects, plans and time entries at any time, and delete progress entries. Deleting a daily task also deletes the days you ticked it. You can change your name, and your password if you have one, in Settings.":
    "কাজ, প্রতিদিনের কাজ, প্রজেক্ট, পরিকল্পনা ও সময়ের হিসাব যেকোনো সময় বদলাতে বা মুছতে পারবেন, আর যোগ করা পরিমাণ মুছতে পারবেন। প্রতিদিনের কাজ মুছলে যে দিনগুলোতে টিক দিয়েছিলেন, তাও মুছে যায়। সেটিংস থেকে আপনার নাম, এবং পাসওয়ার্ড থাকলে সেটি বদলাতে পারবেন।",
  "To delete everything, open Settings and choose Delete account. This removes your account, tasks, daily tasks, projects, plans, progress entries, time entries and login records from the database right away. It can't be undone. The count of tries has no name or email in it, and is removed separately. If you used Google, you can also remove Kaj in the settings of your Google account.":
    "সবকিছু মুছতে সেটিংস খুলে “অ্যাকাউন্ট মুছুন” বেছে নিন। এতে আপনার অ্যাকাউন্ট, কাজ, প্রতিদিনের কাজ, প্রজেক্ট, পরিকল্পনা, অগ্রগতি, সময়ের হিসাব ও লগ ইনের তথ্য সাথে সাথে ডেটাবেস থেকে মুছে যায়। পরে আর ফেরত আনা যায় না। চেষ্টার সংখ্যায় কোনো নাম বা ইমেইল থাকে না, সেটি আলাদাভাবে মোছা হয়। Google ব্যবহার করে থাকলে আপনার Google অ্যাকাউন্টের সেটিংস থেকেও কাজ অ্যাপ সরাতে পারবেন।",
  "Until you delete your account, your data is kept, including records of old logins that ended without logging out.":
    "অ্যাকাউন্ট না মোছা পর্যন্ত আপনার তথ্য রাখা হয়। লগ আউট না করে শেষ হওয়া পুরোনো লগ ইনের তথ্যও এর মধ্যে পড়ে।",
  Questions: "প্রশ্ন থাকলে",
  "Write to {link}.": "{link} ঠিকানায় লিখুন।",
};

export default bn;
