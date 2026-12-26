import Image from "next/image";
import icon from "@/app/icon.svg";
import { getT } from "@/lib/language";

// The app icon and name. The text size comes from the parent.
export default async function Logo() {
  const t = await getT();

  return (
    <span className="inline-flex items-center gap-2">
      <Image src={icon} alt="" loading="eager" className="size-[1.4em]" />
      {t("Kaj")}
    </span>
  );
}
