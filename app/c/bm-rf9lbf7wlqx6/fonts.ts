import { Rozha_One, Roboto, Instrument_Sans } from "next/font/google";

// Rozha One is the Blissful Minds display face. Roboto is the body face in the
// revamp (v1). Instrument Sans gives v2 a sharper, more editorial voice.
export const rozha = Rozha_One({ variable: "--bm-serif", subsets: ["latin"], weight: "400" });
export const roboto = Roboto({ variable: "--bm-sans", subsets: ["latin"], weight: ["400", "500"] });
export const instrument = Instrument_Sans({ variable: "--bm-grot", subsets: ["latin"], weight: ["400", "500", "600"] });
