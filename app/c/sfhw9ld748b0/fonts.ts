import { Instrument_Serif, Figtree, Prata, Mulish, Allura } from "next/font/google";

// v1 (new palette): Instrument Serif display with Figtree for everything else.
export const avV1Display = Instrument_Serif({
  variable: "--av-display-v1",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
export const avV1Text = Figtree({ variable: "--av-text-v1", subsets: ["latin"] });

// v2 (current colors): keeps Prata, the heading face on avenapsych.com today,
// and swaps the mix of ABeeZee, EB Garamond and Anthanista for one clean sans.
export const avV2Display = Prata({ variable: "--av-display-v2", subsets: ["latin"], weight: "400" });
export const avV2Text = Mulish({ variable: "--av-text-v2", subsets: ["latin"] });

// Script accent used sparingly in both versions, a nod to the hand-lettered logo.
export const avScript = Allura({ variable: "--av-script", subsets: ["latin"], weight: "400" });
