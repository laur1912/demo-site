import type { Metadata } from "next";
import Link from "next/link";
import { Lifebuoy } from "./_shared/Lifebuoy";
import { ahSerif, ahSans, ahGrot } from "./_shared/fonts";
import "./chooser.css";

export const metadata: Metadata = {
  title: { absolute: "Anchor Health Counseling: two home page directions | LMR" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const BASE = "/c/kotoc8u33eka";

export default function AnchorChooser() {
  return (
    <main className={`ah-pick ${ahSerif.variable} ${ahSans.variable} ${ahGrot.variable}`}>
      <div className="ah-pick-in">
        <p className="ah-pick-kick">
          <Lifebuoy size={28} stroke="#0a1240" /> Prepared by LMR Digital Marketing for Anchor Health Counseling
        </p>
        <h1>Two home page ideas for Anchor Health</h1>
        <p className="ah-pick-lede">
          Both use your real team, insurance plans and FAQs, in two very different moods. Open each one on your laptop and your phone, scroll to the
          bottom and tap things. The insurance bubbles, therapist filter and FAQ all work.
        </p>
        <div className="ah-pick-grid">
          <Link href={`${BASE}/v1`} className="ah-opt ah-opt-1">
            <div className="ah-prev" aria-hidden="true">
              <span className="c c1" />
              <span className="c c2" />
              <span className="c c3" />
              <b>Feel more like <i>yourself</i> again.</b>
            </div>
            <span className="n">Version 1</span>
            <h2>Overlap</h2>
            <p>
              Deep navy with big drifting circles. As you scroll, they slide together into a Venn diagram showing how
              we match you: the right therapist, your insurance and a reply within 24 hours. Calm and editorial.
            </p>
            <span className="go">Open version 1 →</span>
          </Link>
          <Link href={`${BASE}/v2`} className="ah-opt ah-opt-2">
            <div className="ah-prev" aria-hidden="true">
              <span className="sun" />
              <span className="card" />
              <b>Rough week? Let&apos;s talk it through.</b>
            </div>
            <span className="n">Version 2</span>
            <h2>Check the water</h2>
            <p>
              Bright, bold and a little playful. A &ldquo;How&apos;s the water today?&rdquo; slider makes the waves
              rougher or calmer and points visitors to the right next step. Services stack up as big color panels.
            </p>
            <span className="go">Open version 2 →</span>
          </Link>
        </div>
        <p className="ah-pick-fine">Private preview. Please don&rsquo;t share this link outside your team.</p>
      </div>
    </main>
  );
}
