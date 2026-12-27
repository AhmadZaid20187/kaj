import { Button } from "@heroui/react";
import { Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "@/components/language/LanguageProvider";
import ProjectName from "@/components/projects/ProjectName";
import { KIND_LOOKS } from "@/components/report/time-kinds";
import { TIME_KINDS, formatMinutes } from "@/lib/time";

export default function TimeRow({ entry, onEdit, onDelete }) {
  const { t } = useLanguage();
  const { title, minutes, kind, project } = entry;
  const { icon: Icon, color } = KIND_LOOKS[kind];

  return (
    <li className="hover-row flex min-h-11 rounded-lg ps-2 hover:bg-foreground/5">
      <div className="min-w-0 flex-1 py-2.5">
        <p className="wrap-anywhere">{title}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          <span>{formatMinutes(minutes, t)}</span>
          <span className="inline-flex items-center gap-1.5">
            <Icon aria-hidden="true" className="size-4 shrink-0" style={{ color }} />
            {t(TIME_KINDS[kind])}
          </span>
          {project && <ProjectName project={project} />}
        </p>
      </div>

      <div className="hover-actions flex h-11 shrink-0 items-center">
        <Button
          isIconOnly
          size="sm"
          variant="ghost"
          aria-label={t("Edit {title}", { title })}
          onPress={() => onEdit(entry)}
        >
          <Pencil aria-hidden="true" className="size-4" />
        </Button>
        <Button
          isIconOnly
          size="sm"
          variant="ghost"
          aria-label={t("Delete {title}", { title })}
          onPress={() => onDelete(entry)}
        >
          <Trash2 aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </li>
  );
}
