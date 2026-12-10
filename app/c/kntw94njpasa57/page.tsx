import type { Metadata } from "next";
import Link from "next/link";
import { base, practice } from "./content";
import { accSerif, accSans, tideSans } from "./fonts";
import "./chooser.css";

export const metadata: Metadata = {
  title: { absolute: "Annapolis Counseling Center home page: two directions | LMR" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const options = [
  {
    href: `${base}/v1`,
    n: "Version 1",
    name: "Light and familiar",
    body: "Your 2026 draft with its colors, serif type, and copy, opened up wider and lighter. Adds a scrolling line of what clients tell you, a sailboat slider that shows what sits under the surface, rotating reviews, color-coded quick answers, and a sunset to close.",
    cls: "p1",
  },
  {
    href: `${base}/v2`,
    n: "Version 2",
    name: "Bold and modern",
    body: "The same story told louder. A deep navy hero with a rising sun and big bold type, color-block sections, the sailboat slider, a three-question tool that writes a note to your intake team, and the same sunset close.",
    cls: "p2",
  },
];

export default function AnnapolisChooser() {
  return (
    <main className={`acc-choose ${accSerif.variable} ${accSans.variable} ${tideSans.variable}`}>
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
