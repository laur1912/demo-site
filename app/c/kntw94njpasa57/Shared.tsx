"use client";

import { useId, useState } from "react";
import { surface, underneath, reviews } from "./content";

// Shared by both versions: the tide slider (with its sailboat) and the
// rotating testimonial card. Each version styles them in its own CSS.

export function Tide() {
  const [level, setLevel] = useState(15);
  const id = useId();
  const depth = level / 100;
  return (
    <div className="tide-box" style={{ ["--depth" as string]: depth }} data-reveal>
      <div className="tide-sky">
        <p className="tide-label">What you notice</p>
        <ul>
          {surface.map((s, i) => (
            <li key={s} style={{ opacity: Math.max(0.25, 1 - depth * 1.1 + i * 0.05) }}>
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="tide-water">
        <svg className="tide-boat" viewBox="0 0 64 64" aria-hidden="true">
          <path className="sail-main" d="M31 6 L31 44 L10 44 Z" />
          <path className="sail-jib" d="M34 12 L34 44 L50 44 Z" />
          <path className="mast" d="M32.5 4 L32.5 46" />
          <path className="hull" d="M6 46 H58 L51 56 H13 Z" />
          <path className="flag" d="M32.5 4 L40 7 L32.5 10 Z" />
        </svg>
        <svg className="tide-crest" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 30 C 150 0 300 60 450 30 C 600 0 750 60 900 30 C 1050 0 1200 60 1200 30 L1200 60 L0 60 Z" />
        </svg>
        <p className="tide-label">What&apos;s often underneath</p>
        <ul>
          {underneath.map((s, i) => {
            const shown = depth > 0.2 + i * 0.13;
            return (
              <li key={s} className={shown ? "is-shown" : ""} aria-hidden={!shown}>
                {s}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="tide-control">
        <label htmlFor={id}>Drag to look below the surface</label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
          aria-valuetext={depth > 0.8 ? "All the way down" : depth > 0.2 ? "Below the surface" : "At the surface"}
        />
      </div>
    </div>
  );
}

export function ReviewRotator({ reviewsHref }: { reviewsHref: string }) {
  const [i, setI] = useState(0);
  const r = reviews[i];
  return (
    <div className="rotator" data-reveal>
      <p className="eyebrow">In their words</p>
      <figure aria-live="polite">
        <blockquote key={i}>{r.quote}</blockquote>
        <figcaption>
          <strong>{r.who}</strong>, {r.where}
        </figcaption>
      </figure>
      <div className="rotator-nav">
        {reviews.map((rv, n) => (
          <button key={rv.who} type="button" aria-label={`Review from ${rv.who}`} aria-pressed={n === i} onClick={() => setI(n)} />
        ))}
        <a href={reviewsHref}>Read more reviews</a>
      </div>
    </div>
  );
}
