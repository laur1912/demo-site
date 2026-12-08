import type { Metadata } from "next";
import Link from "next/link";
import { ScaledFrame } from "./ScaledFrame";
import { avV1Display, avV1Text } from "./fonts";
import "./avena.css";
import "./compare.css";

export const metadata: Metadata = {
  title: { absolute: "Avena Psychological Services | Home page, two versions" },
  description: "Two home page versions for Avena Psychological Services: a new palette and the current brand colors.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const versions = [
  {
    n: 1,
    href: "/c/sfhw9ld748b0/v1",
    name: "New palette",
    note: "Cream, deep green and soft sage, closer to the five sites Jolie shared.",
    swatches: ["#f6f1e9", "#2f5546", "#9fc7b4", "#241b15"],
    tag: "Recommended",
  },
  {
    n: 2,
    href: "/c/sfhw9ld748b0/v2",
    name: "Current colors",
    note: "Avena's navy, sky blue and cream, with the pink kept to the button glow.",
    swatches: ["#fefaf3", "#313d5a", "#b8ddf8", "#b8619b"],
    tag: null,
  },
];

export default function Page() {
  return (
    <div className={`av avc ${avV1Display.variable} ${avV1Text.variable}`} data-theme="v1">
      <header className="avc-head av-wrap">
        <span className="av-wordmark">
          <span className="av-wordmark-name">Avena</span>
          <span className="av-wordmark-sub">Psychological Services</span>
        </span>
        <div>
          <p className="av-eyebrow">Home page redesign · 2027</p>
          <h1 className="av-h2 avc-title">Two versions of your new home page.</h1>
          <p className="av-body">
            Both share the same layout and content, so you can compare the colors on their own. Scroll inside either
            preview, or open it full size.
          </p>
        </div>
      </header>

      <main className="av-wrap avc-grid">
        {versions.map((v) => (
          <section key={v.n} className="avc-card" aria-labelledby={`avc-v${v.n}`}>
            <div className="avc-card-top">
              <div>
                <p className="avc-num">Version {v.n}</p>
                <h2 className="av-h3" id={`avc-v${v.n}`}>
                  {v.name}
                  {v.tag && <span className="avc-tag">{v.tag}</span>}
                </h2>
                <p className="avc-note">{v.note}</p>
              </div>
              <ul className="avc-swatches" aria-hidden="true">
                {v.swatches.map((c) => (
                  <li key={c} style={{ background: c }} />
                ))}
              </ul>
            </div>
            <ScaledFrame src={v.href} title={`Version ${v.n}: ${v.name}, live preview`} />
            <Link className="av-btn av-btn-primary av-glow avc-open" href={v.href}>
              Open version {v.n} full size
            </Link>
          </section>
        ))}
      </main>

      <section className="av-wrap avc-why" aria-labelledby="avc-why">
        <h2 className="av-h3" id="avc-why">Why we suggest the new palette</h2>
        <ul>
          <li>Most of the five sites Jolie likes use warm neutrals and deep greens. Version 1 sits in that family.</li>
          <li>Navy plus pink split the attention. With cream and green, the moving hero and photos carry the color.</li>
          <li>The deep green passes contrast checks on buttons and small text, which the pink did not.</li>
          <li>The glow on the buttons stays in both versions.</li>
        </ul>
      </section>
    </div>
  );
}
