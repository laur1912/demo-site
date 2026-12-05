"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { versions, type VersionKey } from "./data";
import h from "./hub.module.css";

// Tabbed "browser" that frames each version as a real, scrollable page.
export function Viewer() {
  const [v, setV] = useState<VersionKey>("before");
  const [phone, setPhone] = useState(false);
  const [marks, setMarks] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const cur = versions.find((x) => x.key === v)!;

  const send = useCallback((on: boolean) => {
    frame.current?.contentWindow?.postMessage({ type: "aeo-highlight", on }, window.location.origin);
  }, []);

  useEffect(() => {
    const ready = (e: MessageEvent) => {
      if (e.origin === window.location.origin && (e.data as { type?: string })?.type === "aeo-ready") send(marks);
    };
    window.addEventListener("message", ready);
    return () => window.removeEventListener("message", ready);
  }, [marks, send]);

  useEffect(() => {
    if (v === "aeo") send(marks);
  }, [marks, v, send]);

  useEffect(() => {
    const show = (e: Event) => {
      const hash = (e as CustomEvent<string>).detail;
      setV("aeo");
      setMarks(true);
      document.getElementById("viewer")?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (hash) {
        setTimeout(() => {
          try {
            frame.current?.contentWindow?.document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" });
          } catch {}
        }, 700);
      }
    };
    const pick = (e: Event) => setV((e as CustomEvent<VersionKey>).detail);
    window.addEventListener("compare:show-aeo", show);
    window.addEventListener("compare:pick", pick);
    return () => {
      window.removeEventListener("compare:show-aeo", show);
      window.removeEventListener("compare:pick", pick);
    };
  }, []);

  return (
    <section id="viewer" className={h.viewer} aria-label="Compare the three versions">
      <div className={h.viewBar}>
        <div className={h.tabs} role="tablist" aria-label="Version">
          {versions.map((x) => (
            <button
              key={x.key}
              role="tab"
              type="button"
              aria-selected={v === x.key}
              aria-controls="version-frame"
              className={h.tab}
              data-v={x.key}
              onClick={() => setV(x.key)}
            >
              <span>{x.n}</span>
              {x.label}
            </button>
          ))}
        </div>
        <div className={h.viewTools}>
          <div className={h.seg} role="group" aria-label="Screen size">
            <button type="button" aria-pressed={!phone} onClick={() => setPhone(false)}>Desktop</button>
            <button type="button" aria-pressed={phone} onClick={() => setPhone(true)}>Phone</button>
          </div>
          <label className={h.switch} data-disabled={v !== "aeo" || undefined}>
            <input type="checkbox" checked={marks && v === "aeo"} disabled={v !== "aeo"} onChange={(e) => setMarks(e.target.checked)} />
            <span aria-hidden="true" />
            Label what AEO adds
          </label>
        </div>
      </div>
      <p className={h.viewLine}>{cur.line}</p>
      <div className={h.browser} data-phone={phone || undefined}>
        <div className={h.chrome}>
          <span className={h.dots} aria-hidden="true"><i /><i /><i /></span>
          <span className={h.url}>
            <span aria-hidden="true">🔒</span> {cur.url}
          </span>
          <a href={cur.href} target="_blank" rel="noopener" className={h.open}>
            Open full page <span aria-hidden="true">↗</span>
          </a>
        </div>
        <iframe
          ref={frame}
          id="version-frame"
          key={cur.href}
          src={cur.href}
          title={`Couples therapy page, ${cur.label} version`}
          className={h.frame}
          onLoad={() => v === "aeo" && send(marks)}
        />
      </div>
    </section>
  );
}
