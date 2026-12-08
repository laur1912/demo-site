import type { Metadata } from "next";
import Link from "next/link";
import { base, practice } from "./content";
import { accSerif, accSans, tideDisplay, tideSans } from "./fonts";
import "./chooser.css";

export const metadata: Metadata = {
  title: { absolute: "Annapolis Counseling Center home page: two directions | LMR" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const options = [
  {
    href: `${base}/v1`,
    n: "Version 1",
    name: "Your draft, refined",
    body: "The 2026 home page you've been working on, with the same colors, fonts, and copy. Sections run wider, the hero gets a sunrise and your video in an arch, and it adds quick answers for search and AI tools, a tappable stress check-in, and a team carousel.",
    cls: "p1",
  },
  {
    href: `${base}/v2`,
    n: "Version 2",
    name: "Bolder: harbor and sunrise",
    body: "A new direction built on your navy and gold. Deep harbor hero with big type and a rising sun, a slider that lowers the water to show what's underneath, a three-question tool that writes a note to your intake team, and a sunset closing section.",
    cls: "p2",
  },
];

export default function AnnapolisChooser() {
  return (
    <main className={`acc-choose ${accSerif.variable} ${accSans.variable} ${tideDisplay.variable} ${tideSans.variable}`}>
      <div className="in">
        <p className="kick">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={practice.logo} alt="" width={40} height={40} />
          Prepared by LMR Digital Marketing for {practice.name}
        </p>
        <h1>Two home page directions</h1>
        <p className="lede">
          Open each one on your laptop and your phone. Everything you can click works, and both are built for answer engines with schema and plain Q&amp;A.
        </p>
        <div className="grid">
          {options.map((o) => (
            <Link key={o.href} href={o.href} className="opt">
              <span className={`thumb ${o.cls}`} aria-hidden="true">
                <span className="t-sun" />
                <span className="t-h">{o.cls === "p1" ? "Heal. Grow." : "Therapy for whatever you've been carrying."}</span>
                <span className="t-wave" />
              </span>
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
