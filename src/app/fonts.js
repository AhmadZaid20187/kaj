import { Hind_Siliguri, Tiro_Bangla } from "next/font/google";

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600"],
});

// Only for page titles (the font-title class). It has no bold.
const tiroBangla = Tiro_Bangla({
  variable: "--font-tiro-bangla",
  subsets: ["bengali", "latin"],
  weight: "400",
});

// Goes on <html>. globals.css reads the two variables.
export const fontVariables = `${hindSiliguri.variable} ${tiroBangla.variable}`;
