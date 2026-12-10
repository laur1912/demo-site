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
    name: "Refreshed palette",
    tag: "Our pick",
    swatches: ["#f7f3ec", "#313d5a", "#8fc3ea", "#e4eff9"],
    body: "Avena's navy and sky blue on warm cream, with the Instrument Serif headings Jolie liked. Calmer and more streamlined, with script accents, the video hero, a services explorer and insurance you can tap.",
  },
  {
    href: "/c/sfhw9ld748b0/v2",
    n: "Version 2",
    name: "Current colors",
    tag: null,
    swatches: ["#fefaf3", "#313d5a", "#b8ddf8", "#b8619b"],
    body: "The same page in Avena's current navy, sky blue, cream and pink, with Prata headings. The pink glow and script accents make this one a little more upbeat.",
  },
];

export default function Chooser() {
  return (
    <main className={`av avc ${avV1Display.variable} ${avV1Text.variable} ${avV2Display.variable}`} data-theme="v1">
      <div className="avc-in">
        <p className="avc-kick">Prepared by LMR Digital Marketing for Avena Psychological Services</p>
        <h1 className="avc-h1">Two home page versions</h1>
        <p className="avc-lede">
          Both versions use the same layout and content, so you can compare the colors and fonts on their own. Open each one on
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
          <h2>Why we suggest version 1</h2>
          <ul>
            <li>It keeps Avena&rsquo;s navy and sky blue, so the brand still feels like Avena.</li>
            <li>Blue accents in place of pink give the page one clear color story, which reads cleaner and easier to scan.</li>
            <li>The navy buttons pass contrast checks on small text. The pink glow on white did not.</li>
            <li>Version 2 is the pick if Jolie wants more energy from the pink.</li>
          </ul>
        </div>
        <p className="avc-fine">Private preview. Please don&rsquo;t share this link outside your team.</p>
      </div>
    </main>
  );
}
