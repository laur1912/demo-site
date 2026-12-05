import { Fraunces, Poppins, Open_Sans } from "next/font/google";

// Type used on Empowered's newer pages (e.g. /eating-disorder-therapy-2/):
// Fraunces headings, Poppins for nav, buttons and labels, Open Sans for body copy.
export const etDisplay = Fraunces({
  variable: "--et-font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const etUi = Poppins({
  variable: "--et-font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const etText = Open_Sans({
  variable: "--et-font-text",
  subsets: ["latin"],
});
