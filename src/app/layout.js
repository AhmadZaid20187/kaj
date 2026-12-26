import { fontVariables } from "@/app/fonts";
import LanguageProvider from "@/components/language/LanguageProvider";
import Toaster from "@/components/ui/Toaster";
import { getLanguage, getMessages, getT } from "@/lib/language";
import "./globals.css";

// The live address, from the same variable as Better Auth, for the addresses in the
// metadata.
const siteUrl = process.env.BETTER_AUTH_URL;

export async function generateMetadata() {
  const t = await getT();
  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: {
      default: t("Kaj: finish your tasks, reach your goals"),
      template: `%s | ${t("Kaj")}`,
    },
    applicationName: "Kaj",
    description: t(
      "Kaj is a personal task and plan tracker. Keep your tasks, projects, plans and goals in one place.",
    ),
  };
}

export default async function RootLayout({ children }) {
  const language = await getLanguage();

  return (
    <html lang={language} className={`dark ${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider language={language} messages={getMessages(language)}>
          {children}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
