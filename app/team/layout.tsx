import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { SiteFooter, SiteHeader } from "./Chrome";
import "./team.css";

// The /team section wears the Ferncroft brand (a made-up practice).
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--fc-display" });
const text = DM_Sans({ subsets: ["latin"], variable: "--fc-text" });

export const metadata: Metadata = {
  title: { template: "%s | Ferncroft Perinatal & Family Therapy", default: "Our therapists | Ferncroft" },
};

export default function TeamLayout({ children }: LayoutProps<"/team">) {
  return (
    <div className={`fc ${display.variable} ${text.variable}`}>
      <a href="#main" className="fc-skip">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
