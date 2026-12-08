import { Source_Serif_4, Hanken_Grotesk, Bricolage_Grotesque } from "next/font/google";

export const ahSerif = Source_Serif_4({ variable: "--ah-serif", subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"] });
export const ahSans = Hanken_Grotesk({ variable: "--ah-sans", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
export const ahGrot = Bricolage_Grotesque({ variable: "--ah-grot", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
