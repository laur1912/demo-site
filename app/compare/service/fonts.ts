import { Cormorant_Garamond, DM_Sans } from "next/font/google";

// Two Larks rebrand type: a high-contrast serif with a soft italic for display,
// and a plain geometric sans for reading.
export const larkDisplay = Cormorant_Garamond({
  variable: "--lark-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const larkText = DM_Sans({
  variable: "--lark-text",
  subsets: ["latin"],
});
