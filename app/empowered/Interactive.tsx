"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { feelings, specialties, journey, brand } from "./content";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Page effects: scroll reveals and header shadow                      */
/* ------------------------------------------------------------------ */
export function PageEffects() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".et-header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const els = document.querySelectorAll<HTMLElement>(".et [data-reveal]");
    let io: IntersectionObserver | undefined;
    if (reduceMotion() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
    } else {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          }),
        { threshold: 0.12 },
      );
      els.forEach((el) => io!.observe(el));
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);
  return null;
}

/* ------------------------------------------------------------------ */
/* Hero headline: Heal, Rebuild, Change spin in one after another      */
/* ------------------------------------------------------------------ */
export function HeroVerbs() {
  const [verb, setVerb] = useState(0);
  const [paused, setPaused] = useState(false);
  const words = brand.tagline;

  useEffect(() => {
    if (paused || reduceMotion()) return;
    const t = setInterval(() => setVerb((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, [paused, words.length]);

  return (
    <h1 className="et-h1">
      <span className="et-h1-kicker">Trauma-informed therapy in Chicago</span>
      <span className="et-h1-lead">Let&rsquo;s</span>
      <span className="et-verbs" data-verb={verb}>
        {words.map((w, i) => (
          <button
            key={w}
            type="button"
            className={`et-verb${i === verb ? " is-on" : ""}`}
            aria-pressed={i === verb}
            onClick={() => {
              setVerb(i);
              setPaused(true);
            }}
          >
            {w.toLowerCase()}
            <span className="et-verb-dot" aria-hidden="true">
              .
            </span>
          </button>
        ))}
      </span>
    </h1>
  );
}

/* ------------------------------------------------------------------ */
/* "What brings you here?" picker (every answer stays in the HTML)     */
/* ------------------------------------------------------------------ */
export function FeelingPicker() {
  const [active, setActive] = useState(feelings[0].id);
  return (
    <div className="et-picker">
      <div className="et-chips" role="tablist" aria-label="What brings you here">
        {feelings.map((x) => (
          <button
            key={x.id}
            role="tab"
            type="button"
            id={`chip-${x.id}`}
            aria-selected={x.id === active}
            aria-controls={`panel-${x.id}`}
            className={`et-chip${x.id === active ? " is-on" : ""}`}
            onClick={() => setActive(x.id)}
          >
            {x.chip}
          </button>
        ))}
      </div>
      {feelings.map((x) => (
        <div
          className="et-card et-match"
          id={`panel-${x.id}`}
          role="tabpanel"
          aria-labelledby={`chip-${x.id}`}
          key={x.id}
          hidden={x.id !== active}
        >
          <h3>{x.title}</h3>
          <p>{x.body}</p>
          <p className="et-label">Where we&rsquo;d start</p>
          <ul className="et-tags">
            {x.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Specialty cards, each with a small hands-on demo                    */
/* ------------------------------------------------------------------ */
function ArtCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const n = useRef(0);

  useEffect(() => {
    const c = ref.current!;
    const fit = () => {
      const r = c.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      const ctx = c.getContext("2d")!;
      ctx.scale(dpr, dpr);
      // Starter strokes so the card never looks empty.
      const css = getComputedStyle(c);
      ["--et-teal", "--et-tan", "--et-blue"].forEach((v, k) => {
        ctx.strokeStyle = css.getPropertyValue(v).trim();
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        ctx.beginPath();
        const y = r.height * (0.32 + k * 0.16);
        ctx.moveTo(r.width * 0.16, y);
        ctx.bezierCurveTo(r.width * 0.36, y - 24, r.width * 0.56, y + 24, r.width * (0.72 + k * 0.04), y - 4);
        ctx.stroke();
      });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const draw = (e: RPointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const ctx = c.getContext("2d")!;
    const names = ["--et-teal", "--et-tan", "--et-blue"];
    ctx.strokeStyle = getComputedStyle(c).getPropertyValue(names[Math.floor(n.current / 40) % 3]).trim() || "#2e8276";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    const from = last.current ?? { x, y };
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    last.current = { x, y };
    n.current += 1;
  };

  return (
    <canvas
      ref={ref}
      className="et-art"
      onPointerMove={draw}
      onPointerLeave={() => (last.current = null)}
      aria-hidden="true"
    />
  );
}

function EmdrDot() {
  return (
    <div className="et-emdr" aria-hidden="true">
      <span className="et-emdr-track" />
      <span className="et-emdr-dot" />
    </div>
  );
}

function IfsParts() {
  return (
    <div className="et-ifs" aria-hidden="true">
      {["Worrier", "Protector", "Achiever", "Kid", "Critic"].map((p, i) => (
        <span key={p} className="et-part" style={{ ["--i" as string]: i }}>
          {p}
        </span>
      ))}
      <span className="et-self">Self</span>
    </div>
  );
}

function DanceBars() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", ((e.clientX - r.left) / r.width).toFixed(3));
  };
  return (
    <div className="et-dance" ref={ref} onPointerMove={move} aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} style={{ ["--i" as string]: i / 13 }} />
      ))}
    </div>
  );
}

const playgrounds: Record<string, () => React.ReactElement> = {
  art: ArtCanvas,
  emdr: EmdrDot,
  ifs: IfsParts,
  dance: DanceBars,
};

export function SpecialtyCards() {
  return (
    <div className="et-spec-grid">
      {specialties.map((s, i) => {
        const Play = playgrounds[s.id];
        return (
          <article
            key={s.id}
            className={`et-card et-spec et-spec-${s.id}`}
            data-reveal
            style={{ ["--d" as string]: `${i * 80}ms` }}
          >
            <div className="et-spec-play">
              <Play />
              <span className="et-spec-hint">{s.hint}</span>
            </div>
            <h3>{s.name}</h3>
            <p>{s.blurb}</p>
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step tracker: tap a step to see what happens                        */
/* ------------------------------------------------------------------ */
export function StepTracker() {
  const [step, setStep] = useState(0);
  const s = journey[step];
  return (
    <div className="et-steps">
      <ol className="et-steps-bar" style={{ ["--p" as string]: step / (journey.length - 1) }}>
        {journey.map((j, i) => (
          <li key={j.title}>
            <button
              type="button"
              className={`et-step-dot${i <= step ? " is-done" : ""}${i === step ? " is-on" : ""}`}
              aria-current={i === step ? "step" : undefined}
              onClick={() => setStep(i)}
            >
              <span className="et-step-n">{i + 1}</span>
              <span className="et-step-t">
                Step {i + 1}: {j.title}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="et-card et-step-card" key={step} aria-live="polite">
        <span className="et-step-big" aria-hidden="true">
          {step + 1}
        </span>
        <div>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </div>
        <div className="et-step-nav">
          <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
            Back
          </button>
          <button
            type="button"
            onClick={() => setStep(Math.min(journey.length - 1, step + 1))}
            disabled={step === journey.length - 1}
          >
            Next step
          </button>
        </div>
      </div>
      {/* Every step stays readable for search engines and screen readers. */}
      <ol className="et-sr">
        {journey.map((j) => (
          <li key={j.title}>
            {j.title}: {j.body}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Before / after switch: shows today's homepage over the redesign     */
/* ------------------------------------------------------------------ */
export function BeforeAfterSwitch({ before }: { before: StaticImageData }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="et-ba" role="group" aria-label="Compare with the current homepage">
        <span className="et-ba-label">Homepage</span>
        <button type="button" aria-pressed={open} onClick={() => setOpen(true)}>
          Before
        </button>
        <button type="button" aria-pressed={!open} onClick={() => setOpen(false)}>
          After
        </button>
      </div>
      {open && (
        <div className="et-ba-overlay" role="dialog" aria-modal="true" aria-label="Current homepage (before)">
          <div className="et-ba-top">
            <span>
              <b>Before:</b> empoweredtherapy.org today
            </span>
            <a href="/compare/home">See what changed, with notes</a>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)}>
              Back to the redesign
            </button>
          </div>
          <div className="et-ba-scroll">
            <Image
              src={before}
              alt="Full-page screenshot of the current empoweredtherapy.org homepage"
              sizes="100vw"
              placeholder="blur"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
