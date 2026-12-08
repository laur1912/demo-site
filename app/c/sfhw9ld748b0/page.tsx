import type { Metadata } from "next";
import Link from "next/link";
import { avV1Display, avV1Text, avV2Display } from "./fonts";
import "./avena.css";
import "./compare.css";

export const metadata: Metadata = {
  title: { absolute: "Avena Psychological Services home page: two versions | LMR" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const options = [
  {
    href: "/c/sfhw9ld748b0/v1",
    n: "Version 1",
    name: "New palette",
    tag: "Our pick",
    swatches: ["#f6f1e9", "#2f5546", "#9fc7b4", "#241b15"],
    body: "Cream, deep green and soft sage, closer to the five sites Jolie shared. Her moving hero, glowing buttons, contact info in several easy-to-find spots, icon specialties you can filter and insurance you can tap.",
  },
  {
    href: "/c/sfhw9ld748b0/v2",
    n: "Version 2",
    name: "Current colors",
    tag: null,
    swatches: ["#fefaf3", "#313d5a", "#b8ddf8", "#b8619b"],
    body: "The same page in Avena's navy, sky blue and cream, with Prata headings. The pink stays on the button glow and the fuchsia highlight bars are gone.",
  },
];

export default function Chooser() {
  return (
    <main className={`av avc ${avV1Display.variable} ${avV1Text.variable} ${avV2Display.variable}`} data-theme="v1">
      <div className="avc-in">
        <p className="avc-kick">Prepared by LMR Digital Marketing for Avena Psychological Services</p>
        <h1 className="avc-h1">Two home page versions</h1>
        <p className="avc-lede">
          Both versions use the same layout and content, so you can compare the colors on their own. Open each one on
          your laptop and your phone. Everything you can click works, and both are built for answer engines with schema
          and plain Q&amp;A.
        </p>
        <div className="avc-grid">
          {options.map((o) => (
            <Link key={o.href} href={o.href} className="avc-opt">
              <span className="avc-top">
                <span className="avc-n">{o.n}</span>
                <span className="avc-swatches" aria-hidden="true">
                  {o.swatches.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
              </span>
              <h2>
                {o.name}
                {o.tag && <span className="avc-tag">{o.tag}</span>}
              </h2>
              <p>{o.body}</p>
              <span className="avc-go">Open {o.n.toLowerCase()} →</span>
            </Link>
          ))}
        </div>
        <div className="avc-why">
          <h2>Why we suggest the new palette</h2>
          <ul>
            <li>Most of the five sites Jolie likes use warm neutrals and deep greens. Version 1 sits in that family.</li>
            <li>Navy plus pink split the attention. With cream and green, the moving hero and photos carry the color.</li>
            <li>The deep green passes contrast checks on buttons and small text, which the pink did not.</li>
            <li>The glow on the buttons stays in both versions.</li>
          </ul>
        </div>
        <p className="avc-fine">Private preview. Please don&rsquo;t share this link outside your team.</p>
      </div>
    </main>
  );
}
