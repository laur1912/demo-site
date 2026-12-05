"use client";

import { useState } from "react";
import { oldPages } from "./data";
import h from "./hub.module.css";

// The duplicate-pages story: three thin old pages fold into the one AEO page.
export function Merge() {
  const [merged, setMerged] = useState(false);
  const [focus, setFocus] = useState(1);

  return (
    <div className={h.merge} data-merged={merged || undefined}>
      <div className={h.mergeHead}>
        <p className={h.kicker}>Before the rebuild</p>
        <h2 id="merge-h" className={h.h2}>Three pages chasing one search</h2>
        <p className={h.sub}>
          The old site had a main couples page plus two thin pages written to grab nearby keywords. Google had to guess which one to rank, so each got a slice and none got enough.
        </p>
        <button type="button" className={h.mergeBtn} onClick={() => setMerged((m) => !m)} aria-pressed={merged}>
          {merged ? "Show them apart" : "Merge them"}
        </button>
      </div>

      <div className={h.stage}>
        <ul className={h.thumbs}>
          {oldPages.map((p, i) => (
            <li key={p.slug} style={{ "--i": i } as React.CSSProperties}>
              <button type="button" className={h.thumb} aria-pressed={focus === i} onClick={() => setFocus(i)}>
                <span className={h.tBar} aria-hidden="true"><i /><i /><i /></span>
                <span className={h.tBanner}>{p.h1}</span>
                <span className={h.tLines} aria-hidden="true"><i /><i /><i /><i /></span>
                <span className={h.tMeta}>
                  <code>{p.slug}</code>
                  <small>{p.words} words</small>
                </span>
                <span className={h.stamp}>{p.main ? "Kept" : "301"}</span>
              </button>
            </li>
          ))}
        </ul>

        <svg className={h.wires} viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50 C150 50 150 150 300 150" />
          <path d="M0 150 L300 150" />
          <path d="M0 250 C150 250 150 150 300 150" />
        </svg>

        <div className={h.one}>
          <span className={h.tBar} aria-hidden="true"><i /><i /><i /></span>
          <span className={h.oneHero}>
            Couples Therapy & Marriage Counseling in <em>Columbus, OH</em>
          </span>
          <span className={h.oneAnswer} aria-hidden="true" />
          <span className={h.oneRows} aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => <i key={i} />)}
          </span>
          <span className={h.tMeta}>
            <code>/services/couples-therapy</code>
            <small>about 2,100 words</small>
          </span>
        </div>
      </div>

      <div className={h.detail} aria-live="polite">
        <div>
          <p className={h.dLabel}>Page title</p>
          <p className={h.dTitle}>{oldPages[focus].title}</p>
        </div>
        <div>
          <p className={h.dLabel}>Keywords it chased</p>
          <p className={h.dChips}>
            {oldPages[focus].targets.map((t) => (
              <span key={t} data-dup={t === "couples counseling columbus" || undefined}>{t}</span>
            ))}
          </p>
        </div>
        <div>
          <p className={h.dLabel}>What happened to it</p>
          <p>{oldPages[focus].kept}</p>
        </div>
      </div>
    </div>
  );
}
