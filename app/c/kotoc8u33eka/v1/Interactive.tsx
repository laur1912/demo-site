"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { team, plans, planAnswer, type Who } from "../_shared/content";

/* Scroll progress rail on the right edge, like a depth gauge. */
export function ScrollRail() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      ref.current?.style.setProperty("--rail", String(max > 0 ? scrollY / max : 0));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);
  return <div ref={ref} className="v1-rail" aria-hidden="true"><span /></div>;
}

/* Header turns solid after the hero. */
export function HeaderState() {
  useEffect(() => {
    const h = document.querySelector<HTMLElement>(".v1-header");
    const on = () => h?.classList.toggle("is-solid", scrollY > 80);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return null;
}

/* Sticky section: four loose circles slide together into a Venn diagram. */
export function VennScroll() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce), (max-width: 900px)").matches) {
      el.style.setProperty("--p", "1");
      el.classList.add("is-static");
      return;
    }
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const total = r.height - innerHeight;
        const raw = total > 0 ? Math.min(1, Math.max(0, -r.top / (total * 0.8))) : 1;
        const eased = 1 - Math.pow(1 - raw, 3);
        el.style.setProperty("--p", eased.toFixed(4));
        el.dataset.stage = raw < 0.35 ? "0" : raw < 0.7 ? "1" : "2";
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, []);

  return (
    <section ref={ref} className="v1-venn" aria-labelledby="venn-title" data-stage="0">
      <div className="v1-venn-sticky">
        <div className="v1-venn-stage" aria-hidden="true">
          <span className="vc vc-a"><b>A therapist who fits you</b></span>
          <span className="vc vc-b"><b>A plan that covers it</b></span>
          <span className="vc vc-c"><b>A reply within 24 hours</b></span>
          <span className="vc-center">Your first session</span>
        </div>
        <div className="v1-venn-copy">
          <p className="v1-eyebrow">How matching works</p>
          <h2 id="venn-title">Good therapy starts where the circles overlap.</h2>
          <p>
            Most people give up on finding a therapist somewhere between the directory, the insurance call and the
            waitlist. Our intake team handles that part for you. Tell us what's going on and when you're free, and we
            line up the right clinician, check your benefits and get back to you within a day.
          </p>
          <a className="v1-btn v1-btn-sun" href="#start">Start the intake form</a>
        </div>
      </div>
    </section>
  );
}

type Tab = { id: string; label: string; forWhom: string; test: (w: Who[], age: number) => boolean; note: string };
const tabs: Tab[] = [
  { id: "me", label: "Me", forWhom: "adults", test: (w) => w.includes("Individuals"), note: "One-on-one sessions for adults, online from wherever you're comfortable." },
  { id: "us", label: "Me and my partner", forWhom: "couples", test: (w) => w.includes("Couples"), note: "Couples therapy for communication, trust and big transitions." },
  { id: "fam", label: "My family", forWhom: "families", test: (w) => w.includes("Families"), note: "Family sessions when everyone at home is feeling the strain." },
  { id: "teen", label: "My teen", forWhom: "teens and preteens", test: (_w, age) => age < 18, note: "Therapists who see teens and preteens, some from age 10." },
];

export function WhoPicker() {
  const [tab, setTab] = useState("me");
  const [state, setState] = useState<"IL" | "CO">("IL");
  const t = tabs.find((x) => x.id === tab)!;
  const list = useMemo(() => team.filter((p) => t.test(p.who, p.minAge) && p.states.includes(state)), [t, state]);
  const shown = list.slice(0, 9);
  const stateName = state === "IL" ? "Illinois" : "Colorado";

  return (
    <div className="v1-who">
      <div className="v1-who-controls">
        <div role="tablist" aria-label="Who is therapy for?" className="v1-tabs">
          {tabs.map((x) => (
            <button key={x.id} role="tab" aria-selected={tab === x.id} aria-controls="who-panel" onClick={() => setTab(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
        <div className="v1-state" role="group" aria-label="Your state">
          {(["IL", "CO"] as const).map((s) => (
            <button key={s} aria-pressed={state === s} onClick={() => setState(s)}>
              {s === "IL" ? "Illinois" : "Colorado"}
            </button>
          ))}
        </div>
      </div>
      <div id="who-panel" role="tabpanel" className="v1-who-panel" aria-live="polite">
        <div className="v1-who-count">
          <strong>{list.length}</strong>
          <span>
            {list.length === 1 ? "therapist" : "therapists"} for {t.forWhom} in {stateName}
          </span>
        </div>
        <p className="v1-who-note">{t.note}</p>
        {list.length > 0 ? (
          <ul className="v1-who-names">
            {shown.map((p) => (
              <li key={p.name}>
                <span className="v1-initials" aria-hidden="true">
                  {p.name.replace("Dr. ", "").split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
                <span>
                  {p.name}
                  <small>{[p.cred, `Ages ${p.minAge}+`].filter(Boolean).join(" · ")}</small>
                </span>
              </li>
            ))}
            {list.length > shown.length && <li className="v1-more">and {list.length - shown.length} more</li>}
          </ul>
        ) : (
          <p className="v1-who-empty">
            Our Colorado clinicians see adults one-on-one right now. Call <a href="tel:+13124719558">(312) 471-9558</a> and
            we'll help you find the right care.
          </p>
        )}
      </div>
    </div>
  );
}

export function InsuranceBubbles() {
  const [sel, setSel] = useState<string | null>(null);
  const ans = sel ? planAnswer(sel) : null;
  const p = plans.find((x) => x.id === sel);
  return (
    <div className="v1-ins">
      <ul className="v1-bubbles" aria-label="Pick your insurance">
        {plans.map((x) => (
          <li key={x.id}>
            <button aria-pressed={sel === x.id} data-ok={String(x.ok)} onClick={() => setSel(x.id)}>
              {x.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="v1-ins-answer" aria-live="polite" data-ok={p ? String(p.ok) : undefined}>
        {ans ? (
          <>
            <p className="v1-ins-title">{ans.title}</p>
            <p>{ans.body}</p>
            <a href="#start" className="v1-link">Start the intake form →</a>
          </>
        ) : (
          <p className="v1-ins-hint">Tap your plan to see where you stand.</p>
        )}
      </div>
    </div>
  );
}
