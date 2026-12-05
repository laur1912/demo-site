import type { Metadata } from "next";
import { Fraunces, Karla } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.practiceName,
    template: `%s | ${site.practiceName}`,
  },
  description: `Therapy for couples and individuals in ${site.city} and online across ${site.state}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${karla.variable}`}>
      <body>
        {/* Site header mounts here (menu/footer thread). */}
        {children}
        {/* Site footer mounts here (menu/footer thread). */}
      </body>
    </html>
  );
}
