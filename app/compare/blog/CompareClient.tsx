"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { callouts, groups, type Callout } from "./callouts";

type View = "before" | "after";
type Pin = { n: number; top: number; left: number; width: number; height: number };

const URLS: Record<View, string> = {
  before: "saltboxcounseling.com/2019/03/postpartum-depression/",
  after: "saltbox.example/blog/postpartum-mental-health-care-gap",
};

export function CompareClient({ before, after, schemaJson }: { before: ReactNode; after: ReactNode; schemaJson: string }) {
  const [view, setView] = useState<View>("before");
  const [active, setActive] = useState<number | null>(null);
  const [pins, setPins] = useState<Pin[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const layers = { before: useRef<HTMLDivElement>(null), after: useRef<HTMLDivElement>(null) };

  // Open on the version named in the address (#before or #after).
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (h === "before" || h === "after") setView(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const measure = useCallback(() => {
    const layer = layers[view].current;
    if (!layer) return;
    const base = layer.getBoundingClientRect();
    const next: Pin[] = [];
    for (const c of callouts) {
      const sel = c[view];
      if (!sel) continue;
      const el = layer.querySelector<HTMLElement>(sel);
      if (!el || el.offsetParent === null) continue;
      const r = el.getBoundingClientRect();
      next.push({ n: c.n, top: r.top - base.top, left: r.left - base.left, width: r.width, height: r.height });
    }
    setPins(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  useLayoutEffect(() => {
    measure();
    const layer = layers[view].current;
    if (!layer) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(layer);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, measure]);

  const choose = (v: View) => {
    setView(v);
    setActive(null);
    history.replaceState(null, "", `#${v}`);
    scroller.current?.scrollTo({ top: 0 });
  };

  const focusCallout = (c: Callout) => {
    setActive(c.n);
    const pin = pins.find((p) => p.n === c.n);
    if (pin && scroller.current) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      scroller.current.scrollTo({ top: Math.max(0, pin.top - 60), behavior: reduce ? "auto" : "smooth" });
    }
    document.getElementById(`cb-note-${c.n}`)?.scrollIntoView({ block: "nearest" });
  };

  const activePin = pins.find((p) => p.n === active);

  return (
    <div className="cb-stage">
      <div className="cb-frame-col">
        <div className="cb-toggle" role="tablist" aria-label="Version">
          {(["before", "after"] as View[]).map((v) => (
            <button key={v} type="button" role="tab" aria-selected={view === v} aria-controls="cb-frame" onClick={() => choose(v)}>
              {v === "before" ? "Before" : "After"}
              <span className="cb-sub">{v === "before" ? ": a typical older post" : ": our format + AEO"}</span>
            </button>
          ))}
        </div>
        <div className="cb-browser" id="cb-frame">
          <div className="cb-bar" aria-hidden="true">
            <span className="cb-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="cb-url">{URLS[view]}</span>
          </div>
          <div className="cb-scroll" ref={scroller} tabIndex={0} aria-label={`${view} version of the post, scrollable`}>
            <div className="cb-layer" ref={layers.before} hidden={view !== "before"}>
              {before}
            </div>
            <div className="cb-layer" ref={layers.after} hidden={view !== "after"}>
              {after}
            </div>
            <div className="cb-pins">
              {activePin && (
                <span
                  className="cb-hl"
                  style={{ top: activePin.top - 6, left: activePin.left - 6, width: activePin.width + 12, height: activePin.height + 12 }}
                />
              )}
              {pins.map((p) => {
                const c = callouts.find((x) => x.n === p.n)!;
                return (
                  <button
                    key={p.n}
                    type="button"
                    className={`cb-pin${active === p.n ? " on" : ""}${c.group === "extra" ? " extra" : ""}`}
                    style={{ top: p.top - 4, left: Math.max(4, p.left - 34) }}
                    aria-label={`Note ${p.n}: ${c.title}`}
                    onClick={() => focusCallout(c)}
                  >
                    {p.n}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <aside className="cb-notes" aria-label="What changed">
        {(Object.keys(groups) as (keyof typeof groups)[]).map((g) => (
          <section key={g}>
            <h2>{groups[g]}</h2>
            <ol>
              {callouts
                .filter((c) => c.group === g)
                .map((c) => {
                  const here = Boolean(c[view]);
                  return (
                    <li key={c.n} id={`cb-note-${c.n}`} className={active === c.n ? "on" : undefined}>
                      <button type="button" className="cb-note" onClick={() => focusCallout(c)} aria-pressed={active === c.n}>
                        <span className={`cb-num${g === "extra" ? " extra" : ""}`}>{c.n}</span>
                        <span className="cb-note-body">
                          <b>{c.title}</b>
                          <span className="cb-line">
                            <em>Before</em> {c.beforeText}
                          </span>
                          <span className="cb-line">
                            <em>After</em> {c.afterText}
                          </span>
                          {!here && !c.schema && <span className="cb-missing">Not on the {view} version</span>}
                        </span>
                      </button>
                      {c.schema && (
                        <details className="cb-schema">
                          <summary>See the schema on the after version</summary>
                          <pre>
                            <code>{schemaJson}</code>
                          </pre>
                        </details>
                      )}
                    </li>
                  );
                })}
            </ol>
          </section>
        ))}
      </aside>
    </div>
  );
}
