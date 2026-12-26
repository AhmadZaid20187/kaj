import { Anek_Bangla, Geist } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Geist has no Bangla letters, so they come from this one. It is only downloaded
// when there is Bangla on the page.
const anekBangla = Anek_Bangla({
  variable: "--font-anek-bangla",
  subsets: ["bengali"],
  preload: false,
});

// Goes on <html>. globals.css reads the two variables.
export const fontVariables = `${geistSans.variable} ${anekBangla.variable}`;
