// Project choices and defaults. No database code here, so both the browser and
// the server can use it.

export const PROJECT_NAME_MAX = 40;

// Saved as the key ("red"). The hex values can be reused in charts.
export const PROJECT_COLORS = {
  red: "#dc2626",
  orange: "#ea580c",
  amber: "#d97706",
  green: "#16a34a",
  teal: "#0d9488",
  sky: "#0284c7",
  blue: "#2563eb",
  violet: "#7c3aed",
  pink: "#db2777",
  gray: "#64748b",
};

// Saved as the name. The pictures are in components/projects/ProjectIcon.js.
export const PROJECT_ICONS = [
  "study", "work", "home", "health", "fitness", "code",
  "book", "travel", "shopping", "savings", "idea", "other",
];

// Saved with the name in the language the user signs up with. After that it is the
// user's own text, so it is never translated.
export const DEFAULT_PROJECTS = [
  { names: { en: "Study", bn: "পড়াশোনা" }, icon: "study", color: "blue" },
  { names: { en: "Work", bn: "অফিস" }, icon: "work", color: "violet" },
  { names: { en: "Home", bn: "বাড়ি" }, icon: "home", color: "orange" },
  { names: { en: "Health", bn: "স্বাস্থ্য" }, icon: "health", color: "green" },
];
