import { Source_Serif_4, Cabin, Instrument_Serif, Bricolage_Grotesque } from "next/font/google";

// Version 1 keeps the draft's type: Source Serif 4 headings, Cabin body.
export const accSerif = Source_Serif_4({ variable: "--acc-serif", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"] });
export const accSans = Cabin({ variable: "--acc-sans", subsets: ["latin"] });

// Version 2 goes bolder: Instrument Serif display, Bricolage Grotesque for everything else.
export const tideDisplay = Instrument_Serif({ variable: "--tide-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
export const tideSans = Bricolage_Grotesque({ variable: "--tide-sans", subsets: ["latin"], axes: ["opsz", "wdth"] });
