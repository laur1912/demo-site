import { Poppins, Open_Sans } from "next/font/google";

// Brand fonts from empoweredtherapy.org: Poppins for headings and nav, Open Sans for body.
export const etDisplay = Poppins({
  variable: "--et-font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const etText = Open_Sans({
  variable: "--et-font-text",
  subsets: ["latin"],
});
