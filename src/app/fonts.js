import { Geist, Hind_Siliguri } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Geist has no Bangla letters, so they come from this one. It is only downloaded
// when there is Bangla on the page.
const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali"],
  weight: ["400", "500", "600"],
  preload: false,
});

// Goes on <html>. globals.css reads the two variables.
export const fontVariables = `${geistSans.variable} ${hindSiliguri.variable}`;
