import type { Metadata } from "next";
import { Fraunces, Karla } from "next/font/google";
import { site } from "@/lib/site";
import { GalleryBar } from "@/components/gallery/GalleryBar";
import { gallery } from "@/lib/gallery";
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
  title: gallery.name,
  description: gallery.blurb,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${karla.variable}`}>
      <body>
        {/* Each example page owns its brand header and footer. Only this
            neutral gallery bar is shared. */}
        <GalleryBar />
        {children}
      </body>
    </html>
  );
}
