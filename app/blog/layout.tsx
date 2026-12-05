import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./components/Chrome";
import { sbSans, sbSerif } from "./fonts";
import "./blog.css";

// The whole /blog section wears the Saltbox Counseling brand.
export const metadata: Metadata = {
  title: { template: "%s | Saltbox Counseling", default: "The Saltbox Journal | Saltbox Counseling" },
};

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <div className={`sb ${sbSerif.variable} ${sbSans.variable}`}>
      <a href="#main" className="sb-skip">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
