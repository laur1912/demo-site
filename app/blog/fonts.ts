import { Newsreader, Instrument_Sans } from "next/font/google";

// Saltbox brand type: Newsreader for headings, Instrument Sans for everything else.
export const sbSerif = Newsreader({
  variable: "--sb-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const sbSans = Instrument_Sans({
  variable: "--sb-sans",
  subsets: ["latin"],
});
