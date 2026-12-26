import { Geist } from "next/font/google";
import Toaster from "@/components/ui/Toaster";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// The live address, from the same variable as Better Auth. On Vercel it must be
// there when the app is built.
const siteUrl = process.env.BETTER_AUTH_URL;

export const metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: "Kaj: finish your tasks, reach your goals", template: "%s | Kaj" },
  applicationName: "Kaj",
  description:
    "Kaj is a personal task and plan tracker. Keep your tasks, projects, plans and goals in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
