import type { Metadata } from "next";
import "./private.css";

// Private client preview for Anchor Health Counseling. Not listed in
// lib/gallery.ts or on the public home page, and kept out of search.
export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
