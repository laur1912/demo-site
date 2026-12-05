"use client";

import { useState } from "react";
import styles from "./lmr.module.css";

const POINTS = [
  {
    title: "A short answer under each heading",
    body: "Each heading is a question people ask. Two sentences right under it answer it plainly, so an AI tool can quote the answer whole.",
  },
  {
    title: "FAQs marked up for search",
    body: "Common questions answered on the page and tagged with FAQ schema, so search engines read them as questions and answers.",
  },
  {
    title: "One strong page per topic",
    body: "Older sites often have several near-copies of the same page. The AEO audit merges them into one page that carries the best of each.",
  },
  {
    title: "Clinically reviewed by",
    body: "A named clinician with their license on the page, plus a short sources box. It shows readers and search tools who stands behind the content.",
  },
  {
    title: "Local details, stated plainly",
    body: "City, insurance, session format and how to book, written out in words so they can be matched to local searches.",
  },
];

export function AeoExplorer() {
  const [active, setActive] = useState(0);
  return (
    <div className={styles.aeo}>
      <div className={styles.pageMock} aria-hidden="true">
        <div className={styles.mockBar}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.mockBody}>
          <div className={`${styles.mockH1} ${active === 2 ? styles.hl : ""}`}>
            <Pin n={3} on={active === 2} />
            Anxiety therapy in your city
          </div>
          <div className={`${styles.mockRow} ${active === 4 ? styles.hl : ""}`}>
            <Pin n={5} on={active === 4} />
            In person and online · Most PPO plans · Book a free call
          </div>
          <div className={`${styles.mockQ} ${active === 0 ? styles.hl : ""}`}>
            <Pin n={1} on={active === 0} />
            <b>How do I know if I need therapy for anxiety?</b>
            <i />
            <i className={styles.short} />
          </div>
          <div className={`${styles.mockFaq} ${active === 1 ? styles.hl : ""}`}>
            <Pin n={2} on={active === 1} />
            <b>FAQ</b>
            <span>How long are sessions?</span>
            <span>Do you take insurance?</span>
            <span>Can I start online?</span>
          </div>
          <div className={`${styles.mockReview} ${active === 3 ? styles.hl : ""}`}>
            <Pin n={4} on={active === 3} />
            Clinically reviewed by a licensed clinician · Sources
          </div>
        </div>
      </div>
      <ol className={styles.points}>
        {POINTS.map((p, i) => (
          <li key={p.title}>
            <button
              type="button"
              aria-expanded={active === i}
              onClick={() => setActive(i)}
              className={active === i ? styles.pointOn : undefined}
            >
              <span className={styles.num}>{i + 1}</span>
              <span>
                <b>{p.title}</b>
                {active === i ? <span className={styles.pointBody}>{p.body}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Pin({ n, on }: { n: number; on: boolean }) {
  return <span className={`${styles.pin} ${on ? styles.pinOn : ""}`}>{n}</span>;
}
