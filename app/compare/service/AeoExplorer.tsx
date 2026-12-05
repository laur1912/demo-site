"use client";

import { useState } from "react";
import { callouts } from "./data";
import { answerBox, jsonLd } from "./aeo/content";
import h from "./hub.module.css";

const schemaSample = JSON.stringify(
  {
    "@type": "FAQPage",
    mainEntity: [(jsonLd["@graph"].find((g) => g["@type"] === "FAQPage") as { mainEntity: unknown[] }).mainEntity[0]],
  },
  null,
  2,
);

// Interactive list of what the AEO version adds, each with a before/after.
export function AeoExplorer() {
  const [i, setI] = useState(0);
  const c = callouts[i];
  const target = c.id === "merged" ? "office" : c.id === "schema" ? "faq" : c.id === "reviewer" ? "top" : c.id === "headings" ? "how" : c.id === "faq" ? "faq" : c.id === "insurance" ? "insurance" : "answer";

  return (
    <div className={h.explorer}>
      <div className={h.exList} role="tablist" aria-label="What AEO adds" aria-orientation="vertical">
        {callouts.map((x, n) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`ex-${x.id}`}
            aria-selected={n === i}
            aria-controls="ex-panel"
            className={h.exItem}
            onClick={() => setI(n)}
          >
            <span className={h.exNum}>{String(n + 1).padStart(2, "0")}</span>
            {x.title}
          </button>
        ))}
      </div>

      <div id="ex-panel" role="tabpanel" aria-labelledby={`ex-${c.id}`} className={h.exPanel}>
        <h3 className={h.exTitle}>{c.title}</h3>
        <p className={h.exWhy}>{c.why}</p>
        <div className={h.ba}>
          <div className={h.baBefore}>
            <span>Before</span>
            <p>{c.before}</p>
          </div>
          <div className={h.baAfter}>
            <span>New look + AEO</span>
            <p>{c.after}</p>
          </div>
        </div>

        {c.id === "schema" ? (
          <pre className={h.code} tabIndex={0} aria-label="Part of the page's JSON-LD">
            <code>{schemaSample}</code>
          </pre>
        ) : null}

        {c.id === "answer" ? (
          <figure className={h.ai}>
            <figcaption>Illustration: how an AI answer could quote this page</figcaption>
            <p className={h.aiQ}>Is there a couples therapist in Columbus that takes Medicaid?</p>
            <div className={h.aiA}>
              <p>
                Yes. {answerBox.split(". ").slice(1, 3).join(". ")}.
              </p>
              <span className={h.cite}>twolarks.com · Couples therapy</span>
            </div>
          </figure>
        ) : null}

        <button
          type="button"
          className={h.showBtn}
          onClick={() => window.dispatchEvent(new CustomEvent("compare:show-aeo", { detail: target }))}
        >
          Show it on the page <span aria-hidden="true">↑</span>
        </button>
      </div>
    </div>
  );
}
