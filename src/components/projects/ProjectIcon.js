import {
  BookOpen, Briefcase, Code, Dumbbell, GraduationCap, HeartPulse, House, Lightbulb, PiggyBank,
  Plane, Shapes, ShoppingBag,
} from "lucide-react";
import { PROJECT_COLORS } from "@/lib/projects";

// One picture for each name in PROJECT_ICONS (src/lib/projects.js)
const ICONS = {
  study: GraduationCap,
  work: Briefcase,
  home: House,
  health: HeartPulse,
  fitness: Dumbbell,
  code: Code,
  book: BookOpen,
  travel: Plane,
  shopping: ShoppingBag,
  savings: PiggyBank,
  idea: Lightbulb,
  other: Shapes,
};

export default function ProjectIcon({ icon, color }) {
  const Picture = ICONS[icon] ?? ICONS.other;
  const hex = PROJECT_COLORS[color] ?? PROJECT_COLORS.gray;

  return (
    <span
      className="flex size-10 shrink-0 items-center justify-center rounded-xl"
      style={{
        // Lighter than the saved color, so it can be read on the dark page
        color: `color-mix(in oklab, ${hex} 60%, white)`,
        backgroundColor: `color-mix(in oklab, ${hex} 18%, transparent)`,
      }}
    >
      <Picture aria-hidden="true" className="size-5" />
    </span>
  );
}
