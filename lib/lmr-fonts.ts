import { DM_Sans, DM_Serif_Display } from "next/font/google";

// LMR brand type, used only by the gallery bar and the gallery home page.
export const lmrSerif = DM_Serif_Display({
  variable: "--font-lmr-serif",
  subsets: ["latin"],
  weight: "400",
});

export const lmrSans = DM_Sans({
  variable: "--font-lmr-sans",
  subsets: ["latin"],
});

export const lmrFontVars = `${lmrSerif.variable} ${lmrSans.variable}`;
