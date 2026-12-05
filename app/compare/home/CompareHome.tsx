"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Callout } from "./callouts";
import s from "./compare-home.module.css";

type Mode = "before" | "after" | "both";

export default function CompareHome({
  callouts,
  beforeImg,
  afterHref,
}: {
  callouts: Callout[];
  beforeImg: StaticImageData;
  afterHref: string;
}) {
  const [mode, setMode] = useState<Mode>("both");
  const [active, setActive] = useState<number | null>(null);
  const beforeRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  // Side by side only fits on wide screens; start on "after" on narrow ones.
  useEffect(() => {
    if (window.matchMedia("(max-width: 999px)").matches) setMode("after");
  }, []);

  // Inside the frame, hide the gallery bar so the page reads like the real site.
  const onFrameLoad = useCallback(() => {
    const doc = frameRef.current?.contentDocument;
    if (!doc || doc.getElementById("cmp-embed")) return;
    const st = doc.createElement("style");
    st.id = "cmp-embed";
    st.textContent = "[data-gallery-bar],.et-ba{display:none!important}";
    doc.head.appendChild(st);
  }, []);

  // The frame can finish loading before hydration attaches onLoad.
  useEffect(() => {
    const doc = frameRef.current?.contentDocument;
    if (doc?.readyState === "complete" && doc.URL !== "about:blank") onFrameLoad();
  }, [mode, onFrameLoad]);

  const go = useCallback(
    (i: number) => {
      const c = callouts[i];
      setActive(i);
      const smooth: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      const b = beforeRef.current;
      if (b) {
        const img = b.querySelector("img");
        const h = img?.getBoundingClientRect().height ?? b.scrollHeight;
        b.scrollTo({ top: Math.max(0, (h * c.beforeY) / 100 - 80), behavior: smooth });
      }
      const win = frameRef.current?.contentWindow;
      const el = win?.document.getElementById(c.afterId);
      if (win && el) {
        const top = el.getBoundingClientRect().top + win.scrollY - 70;
        win.scrollTo({ top: c.afterId === "top" ? 0 : top, behavior: smooth });
      }
      if (mode === "both" || window.innerWidth < 1000) {
        document.getElementById("compare-stage")?.scrollIntoView({ behavior: smooth, block: "start" });
      }
    },
    [callouts, mode],
  );

  const showBefore = mode !== "after";
  const showAfter = mode !== "before";

  return (
    <>
      <div className={s.toolbar} id="compare-stage">
        <div className={s.toggle} role="radiogroup" aria-label="Which version to show">
          {(
            [
              ["before", "Before"],
              ["both", "Side by side"],
              ["after", "After"],
            ] as [Mode, string][]
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              className={`${s.toggleBtn} ${m === "both" ? s.bothBtn : ""}`}
              onClick={() => setMode(m)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className={s.hint}>Tap a numbered note to jump both versions to that spot.</p>
      </div>

      <div className={`${s.stage} ${mode === "both" ? s.stageBoth : ""}`}>
        {showBefore && (
          <figure className={s.pane}>
            <figcaption className={s.chrome}>
              <span className={s.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={s.url}>empoweredtherapy.org</span>
              <span className={`${s.badge} ${s.badgeBefore}`}>Before</span>
            </figcaption>
            <div className={s.viewport} ref={beforeRef} tabIndex={0} aria-label="Current homepage screenshot, scrollable">
              <div className={s.shot}>
                <Image
                  src={beforeImg}
                  alt="Full-page screenshot of the current empoweredtherapy.org homepage, December 2026"
                  sizes="(min-width: 1000px) 50vw, 100vw"
                  placeholder="blur"
                />
                {callouts.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`${s.pin} ${active === i ? s.pinOn : ""}`}
                    style={{ top: `${c.beforeY}%`, left: `${c.beforeX}%` }}
                    onClick={() => go(i)}
                    aria-label={`Note ${i + 1}: ${c.title}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          </figure>
        )}
        {showAfter && (
          <figure className={s.pane}>
            <figcaption className={s.chrome}>
              <span className={s.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={s.url}>empoweredtherapy.org (redesign)</span>
              <a className={`${s.badge} ${s.badgeAfter}`} href={afterHref}>
                After, open full page
              </a>
            </figcaption>
            <div className={s.viewport}>
              <iframe
                ref={frameRef}
                className={s.frame}
                src={afterHref}
                title="Redesigned Empowered Therapy homepage, live and interactive"
                onLoad={onFrameLoad}
              />
            </div>
          </figure>
        )}
      </div>

      <ol className={s.notes}>
        {callouts.map((c, i) => (
          <li key={i} className={active === i ? s.noteOn : ""}>
            <button type="button" className={s.noteBtn} onClick={() => go(i)} aria-current={active === i}>
              <span className={s.num}>{i + 1}</span>
              <span className={s.noteHead}>
                <span className={s.tag} data-tag={c.tag}>
                  {c.tag}
                </span>
                <strong>{c.title}</strong>
              </span>
            </button>
            <div className={s.noteBody}>
              <p>
                <b>Before.</b> {c.before}
              </p>
              <p>
                <b>After.</b> {c.after}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
