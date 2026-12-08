import type { Metadata } from "next";
import Link from "next/link";
import { BASE } from "./content";
import { rozha, instrument } from "./fonts";
import { Sun } from "./Shared";
import "./demo.css";
import "./chooser.css";

export const metadata: Metadata = {
  title: { absolute: "Blissful Minds home page: two directions | LMR" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const options = [
  { href: `${BASE}/v1`, n: "Version 1", name: "Revamp, widened", body: "The Revamp 2026 design you saw, rebuilt so every section uses the full width of the screen. Glassy nav, daisy hero, hover panels, care picker, live state clocks. Adds a question and answer section for search and AI answers." },
  { href: `${BASE}/v2`, n: "Version 2", name: "Sunrise desk", body: "A new direction in the same colors and type. Deep teal hero with a rising sun and a live office desk, arch-cropped photos, a four-step visit path, an indexed condition finder and open answers to common questions." },
];

export default function Chooser() {
  return (
    <main className={`bm-choose ${rozha.variable} ${instrument.variable}`}>
      <div className="in">
        <p className="kick"><Sun className="s" /> Prepared by LMR Digital Marketing for Blissful Minds</p>
        <h1>Two home page directions</h1>
        <p className="lede">Open each one on your laptop and your phone. Everything you can click works, and both are built for answer engines with schema and plain Q&amp;A.</p>
        <div className="grid">
          {options.map((o) => (
            <Link key={o.href} href={o.href} className="opt">
              <span className="n">{o.n}</span>
              <h2>{o.name}</h2>
              <p>{o.body}</p>
              <span className="go">Open {o.n.toLowerCase()} →</span>
            </Link>
          ))}
        </div>
        <p className="fine">Private preview. Please don&rsquo;t share this link outside your team.</p>
      </div>
    </main>
  );
}
