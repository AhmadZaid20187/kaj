import { PROJECT_COLORS } from "@/lib/projects";

// The project of a task: a dot in its color, and its name
export default function ProjectName({ project }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        aria-hidden="true"
        className="size-2.5 shrink-0 rounded-full"
        style={{ backgroundColor: PROJECT_COLORS[project.color] }}
      />
      <span className="wrap-anywhere">{project.name}</span>
    </span>
  );
}
