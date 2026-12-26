import { useLanguage } from "@/components/language/LanguageProvider";
import { formatTime } from "@/lib/daily";

// The time it is now, on the border between two rows. It has no height, so the rows
// don't move when it appears.
export default function NowMarker({ time }) {
  const { language, t } = useLanguage();

  return (
    <li className="pointer-events-none relative z-1 h-0">
      <div className="absolute inset-x-0 flex -translate-y-1/2 items-center text-accent">
        <span className="w-20 shrink-0 pe-3 text-end text-[13px] leading-4 font-medium tabular-nums">
          <span className="sr-only">{t("Now:")} </span>
          {formatTime(time, language)}
        </span>
        <span aria-hidden="true" className="-ms-[3px] size-[7px] shrink-0 rounded-full bg-accent" />
        <span aria-hidden="true" className="h-px flex-1 bg-accent/40" />
      </div>
    </li>
  );
}
