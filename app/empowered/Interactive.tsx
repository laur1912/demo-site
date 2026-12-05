"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { feelings, specialties, brand } from "./content";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Page effects: scroll reveals, header state, journey progress        */
/* ------------------------------------------------------------------ */
export function PageEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".et");
    const header = document.querySelector<HTMLElement>(".et-header");
    const journey = document.querySelector<HTMLElement>(".et-journey");

    const onScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 24);
      if (journey) {
        const r = journey.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
        journey.style.setProperty("--p", p.toFixed(3));
        journey.querySelectorAll<HTMLElement>(".et-step").forEach((s, i, all) => {
          s.classList.toggle("is-lit", p >= i / all.length + 0.02);
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const els = root?.querySelectorAll<HTMLElement>("[data-reveal]") ?? [];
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
/* Hero: rotating verbs + blobs that lean toward the pointer           */
/* ------------------------------------------------------------------ */
export function HeroStage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [verb, setVerb] = useState(0);
  const [paused, setPaused] = useState(false);
  const words = brand.tagline;

  useEffect(() => {
    if (paused || reduceMotion()) return;
    const t = setInterval(() => setVerb((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, [paused, words.length]);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduceMotion()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <div className="et-hero" ref={ref} onPointerMove={onMove} data-verb={verb}>
      <div className="et-blobs" aria-hidden="true">
        <span className="et-blob b1" />
        <span className="et-blob b2" />
        <span className="et-blob b3" />
        <span className="et-grain" />
      </div>
      <div className="et-wrap et-hero-grid">
        <div className="et-hero-copy">
          <h1 className="et-h1">
            <span className="et-eyebrow et-h1-kicker">Trauma-informed therapy in Chicago</span>
            <span className="et-h1-lead">Let&rsquo;s</span>
            <span className="et-verbs" aria-live="polite">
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
                  <span className="et-verb-dot" aria-hidden="true">.</span>
                </button>
              ))}
            </span>
          </h1>
          {children}
        </div>
        <BreathOrb />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Breathing orb: a one minute reset right in the hero                 */
/* ------------------------------------------------------------------ */
const PHASES = [
  { label: "Breathe in", ms: 4000, cls: "in" },
  { label: "Hold", ms: 4000, cls: "hold" },
  { label: "Breathe out", ms: 6000, cls: "out" },
];

export function BreathOrb() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [rounds, setRounds] = useState(0);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      const next = (phase + 1) % PHASES.length;
      if (next === 0) setRounds((r) => r + 1);
      setPhase(next);
    }, PHASES[phase].ms);
    return () => clearTimeout(t);
  }, [running, phase]);

  useEffect(() => {
    if (rounds >= 4) setRunning(false);
  }, [rounds]);

  const p = PHASES[phase];
  const state = running ? p.cls : "idle";
  return (
    <div className="et-orb-wrap">
      <button
        type="button"
        className={`et-orb is-${state}`}
        style={{ ["--dur" as string]: `${p.ms}ms` }}
        onClick={() => {
          if (running) {
            setRunning(false);
          } else {
            setPhase(0);
            setRounds(0);
            setRunning(true);
          }
        }}
        aria-label={running ? "Stop breathing exercise" : "Start a one minute breathing exercise"}
      >
        <span className="et-orb-ring r1" aria-hidden="true" />
        <span className="et-orb-ring r2" aria-hidden="true" />
        <span className="et-orb-core">
          <span className="et-orb-label" aria-live="polite">
            {running ? p.label : rounds >= 4 ? "Nice work" : "Tap to breathe"}
          </span>
          <span className="et-orb-sub">
            {running ? `Round ${rounds + 1} of 4` : rounds >= 4 ? "Tap to go again" : "A one minute reset"}
          </span>
        </span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "What's going on?" picker                                          */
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
          className="et-match"
          id={`panel-${x.id}`}
          role="tabpanel"
          aria-labelledby={`chip-${x.id}`}
          key={x.id}
          hidden={x.id !== active}
        >
          <p className="et-match-kicker">Here&rsquo;s where we&rsquo;d start</p>
          <h3 className="et-match-title">{x.title}</h3>
          <p className="et-match-body">{x.body}</p>
          <ul className="et-tags">
            {x.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <a className="et-btn et-btn-solid" href="#start">
            Talk to our intake team
          </a>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Specialty cards, each with its own little interaction              */
/* ------------------------------------------------------------------ */
function ArtCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const hue = useRef(0);
  const drawing = useRef(false);

  useEffect(() => {
    const c = ref.current!;
    const fit = () => {
      const r = c.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      c.getContext("2d")!.scale(dpr, dpr);
    };
    fit();
    // A starter doodle so the card never looks empty.
    const ctx0 = c.getContext("2d")!;
    const r0 = c.getBoundingClientRect();
    const css0 = getComputedStyle(c);
    ["--et-a", "--et-b", "--et-c"].forEach((v, k) => {
      ctx0.strokeStyle = css0.getPropertyValue(v).trim();
      ctx0.lineWidth = 10;
      ctx0.lineCap = "round";
      ctx0.beginPath();
      const y = r0.height * (0.3 + k * 0.17);
      ctx0.moveTo(r0.width * 0.15, y);
      ctx0.bezierCurveTo(r0.width * 0.35, y - 30, r0.width * 0.55, y + 30, r0.width * (0.7 + k * 0.05), y - 6);
      ctx0.stroke();
    });
    let raf = 0;
    const fade = () => {
      if (!drawing.current) {
        raf = requestAnimationFrame(fade);
        return;
      }
      const ctx = c.getContext("2d")!;
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.018)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.restore();
      raf = requestAnimationFrame(fade);
    };
    raf = requestAnimationFrame(fade);
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
    };
  }, []);

  const draw = (e: RPointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const ctx = c.getContext("2d")!;
    drawing.current = true;
    const names = ["--et-a", "--et-b", "--et-c"];
    const pick = names[Math.floor(hue.current / 40) % names.length];
    ctx.strokeStyle = getComputedStyle(c).getPropertyValue(pick).trim() || "#888";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const from = last.current ?? { x, y };
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    last.current = { x, y };
    hue.current += 1;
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
  const tilt = (e: RPointerEvent<HTMLElement>) => {
    if (reduceMotion() || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height - 0.5) * -6).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 6).toFixed(2)}deg`);
  };
  const reset = (e: RPointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="et-spec-grid">
      {specialties.map((s, i) => {
        const Play = playgrounds[s.id];
        return (
          <article
            key={s.id}
            className={`et-spec et-spec-${s.id}`}
            onPointerMove={tilt}
            onPointerLeave={reset}
            data-reveal
            style={{ ["--d" as string]: `${i * 90}ms` }}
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
/* In person or video toggle                                           */
/* ------------------------------------------------------------------ */
export function MeetToggle() {
  const [mode, setMode] = useState<"office" | "video">("office");
  return (
    <div className={`et-meet is-${mode}`}>
      <div className="et-switch" role="radiogroup" aria-label="How would you like to meet?">
        <button type="button" role="radio" aria-checked={mode === "office"} onClick={() => setMode("office")}>
          In the Loop
        </button>
        <button type="button" role="radio" aria-checked={mode === "video"} onClick={() => setMode("video")}>
          On video
        </button>
        <span className="et-switch-pill" aria-hidden="true" />
      </div>
      <div className="et-meet-stage">
        <div className="et-meet-card" hidden={mode !== "office"}>
          <svg viewBox="0 0 240 120" className="et-skyline" aria-hidden="true">
            <path d="M0 120V70h18V44h14v26h12V30h22v90h8V56h20V18h8v-8h6v8h8v102h10V64h18v56h10V40h24v80h10V74h16v46h14V52h22v68z" />
          </svg>
          <h3>Our Loop office</h3>
          <p>
            {brand.address.street}
            <br />
            {brand.address.city}
          </p>
          <p className="et-muted">Right on Michigan Avenue, easy to reach by L, bus or Metra.</p>
        </div>
        <div className="et-meet-card" hidden={mode !== "video"}>
          <div className="et-screen" aria-hidden="true">
            <span className="et-screen-face a" />
            <span className="et-screen-face b" />
            <span className="et-screen-bar" />
          </div>
          <h3>Secure video sessions</h3>
          <p>From your couch, your car or your lunch break, anywhere in Illinois, Michigan, Ohio, Vermont, Minnesota and PsyPact states.</p>
          <p className="et-muted">Lots of clients mix the two depending on the week.</p>
        </div>
      </div>
    </div>
  );
}
