import { Gloock, Figtree } from "next/font/google";

// Marigold House brand fonts: Gloock for display, Figtree for text.
export const mhDisplay = Gloock({
  variable: "--mh-font-display",
  subsets: ["latin"],
  weight: "400",
});

export const mhText = Figtree({
  variable: "--mh-font-text",
  subsets: ["latin"],
});
