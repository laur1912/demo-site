import type { Metadata } from "next";
import Link from "next/link";
import { BASE, LOGO } from "./content";

export const metadata: Metadata = {
  title: { absolute: "HOPE Therapy Group: two home page ideas" },
};

export default function HopeChooser() {
  return (
    <main className="hope-pick">
      <div className="hope-pick__in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="HOPE Therapy Group" width={477} height={212} />
        <h1>Two ideas for your new home page</h1>
        <p>
          Both use the colors, type and voice from your newest landing pages. Open each one, scroll all the way down,
          and tap things. Most sections respond.
        </p>
        <div className="hope-pick__grid">
          <Link className="hope-pick__card" href={`${BASE}/v1`}>
            <div className="hope-pick__swatch hope-pick__swatch--1" aria-hidden="true" />
            <b>Version 1: Sunrise</b>
            <span>
              Closest to your new landing pages. A matcher in the hero gets visitors from “who is this for” to a booked
              call in three taps.
            </span>
            <em>Open version 1 →</em>
          </Link>
          <Link className="hope-pick__card" href={`${BASE}/v2`}>
            <div className="hope-pick__swatch hope-pick__swatch--2" aria-hidden="true" />
            <b>Version 2: Daybreak</b>
            <span>
              Bolder and more editorial. The page moves from night to morning as you scroll, with a sun that rises along
              the way.
            </span>
            <em>Open version 2 →</em>
          </Link>
        </div>
        <small>Private preview by LMR Digital Marketing. Not indexed by search engines.</small>
      </div>
    </main>
  );
}
