import type { Metadata } from "next";
import { Poppins, Bricolage_Grotesque } from "next/font/google";
import "./hope.css";

// Private client preview for HOPE Therapy Group. Not listed in the gallery,
// not indexed, and the LMR gallery bar is hidden in hope.css.
const poppins = Poppins({
  variable: "--hope-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const bricolage = Bricolage_Grotesque({
  variable: "--hope-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function HopeLayout({ children }: { children: React.ReactNode }) {
  return <div className={`hope-root ${poppins.variable} ${bricolage.variable}`}>{children}</div>;
}
