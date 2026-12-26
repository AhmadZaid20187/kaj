import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { createT, isLanguage, LANGUAGE_COOKIE } from "@/lib/i18n";
import bn from "@/messages/bn";

// The first language of the browser that Kaj has. The header looks like
// "bn-BD,bn;q=0.9,en;q=0.8", where a higher q means the user likes it more.
function getBrowserLanguage(header) {
  const choices = (header ?? "").split(",").map((part) => {
    const [name, ...options] = part.trim().toLowerCase().split(";");
    const quality = options.find((option) => option.trim().startsWith("q="));
    return {
      language: name.split("-")[0],
      quality: quality ? Number(quality.trim().slice(2)) : 1,
    };
  });
  return choices
    .filter(({ language, quality }) => isLanguage(language) && quality > 0)
    .sort((a, b) => b.quality - a.quality)[0]?.language;
}

// "bn" or "en", for this request. cache() means it is worked out once.
export const getLanguage = cache(async () => {
  const saved = (await cookies()).get(LANGUAGE_COOKIE)?.value;
  if (isLanguage(saved)) return saved;
  return getBrowserLanguage((await headers()).get("accept-language")) ?? "en";
});

// The translations to send to the browser. English needs none.
export function getMessages(language) {
  return language === "bn" ? bn : null;
}

// t() for server components, generateMetadata and server actions. Client components
// use useLanguage().
export const getT = cache(async () => {
  const language = await getLanguage();
  return createT(language, getMessages(language));
});
