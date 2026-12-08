"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { avena, specialties, filters, insurance, type Category } from "./content";
import { Svg } from "./Icons";

const BASE = "/c/sfhw9ld748b0";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Scroll reveals, header shadow, marker swipes ------------------------ */
export function PageEffects() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".av-header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const els = document.querySelectorAll<HTMLElement>(".av [data-reveal], .av .av-mark");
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
        { threshold: 0.2 },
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

/* Hero video: her moving image, with a pause control ------------------ */
export function HeroVideo({ poster }: { poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reduceMotion()) {
      ref.current?.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="av-hero-video"
        src={avena.heroVideo}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <button type="button" className="av-hero-pause" onClick={toggle} aria-label={playing ? "Pause background video" : "Play background video"}>
        <Svg name={playing ? "pause" : "play"} size={16} />
      </button>
    </>
  );
}

/* Specialties: simple icons, filterable --------------------------------- */
export function SpecialtyFilter() {
  const [cat, setCat] = useState<"all" | Category>("all");
  const shown = specialties.filter((s) => cat === "all" || s.cat === cat);
  return (
    <>
      <div className="av-filters" role="group" aria-label="Filter specialties">
        {filters.map((f) => (
          <button key={f.id} type="button" className="av-chip" aria-pressed={cat === f.id} onClick={() => setCat(f.id)}>
            {f.label}
            <span className="av-chip-count">{f.id === "all" ? specialties.length : specialties.filter((s) => s.cat === f.id).length}</span>
          </button>
        ))}
      </div>
      <ul className="av-spec-grid" aria-live="polite">
        {shown.map((s) => (
          <li key={s.name} className="av-spec">
            <span className="av-spec-icon">
              <Svg name={s.icon} size={26} />
            </span>
            <span className="av-spec-text">
              <span className="av-spec-name">{s.name}</span>
              <span className="av-spec-blurb">{s.blurb}</span>
            </span>
            <Svg name="arrow" size={18} className="av-spec-arrow" />
          </li>
        ))}
      </ul>
    </>
  );
}

/* Insurance: every plan is a button that answers "am I covered?" ------- */
export function InsurancePicker() {
  const [pick, setPick] = useState<string | null>(null);
  const item = insurance.find((i) => i.id === pick);
  return (
    <div className="av-ins">
      <p className="av-ins-prompt" id="av-ins-prompt">
        Tap your plan to see where you stand.
      </p>
      <div className="av-ins-chips" role="group" aria-labelledby="av-ins-prompt">
        {insurance.map((i) => (
          <button
            key={i.id}
            type="button"
            className={`av-ins-chip is-${i.status}`}
            aria-pressed={pick === i.id}
            aria-controls="av-ins-answer"
            onClick={() => setPick(pick === i.id ? null : i.id)}
          >
            {i.status !== "private" && <Svg name="check" size={16} />}
            {i.name}
          </button>
        ))}
      </div>
      <div id="av-ins-answer" className={`av-ins-answer${item ? " is-open" : ""}`} aria-live="polite">
        {item ? (
          <>
            <p className="av-ins-status">
              {item.status === "in" ? "In-network" : item.status === "via" ? "In-network through UnitedHealthcare" : "Private pay"}
            </p>
            <p className="av-ins-detail">{item.detail}</p>
            <div className="av-ins-actions">
              <a className="av-btn av-btn-primary av-btn-sm" href="#contact">
                Check my coverage
              </a>
              <a className="av-textlink" href={avena.phoneHref}>
                Or call {avena.phone}
              </a>
            </div>
          </>
        ) : (
          <p className="av-ins-detail av-ins-empty">Your answer shows up here, along with what to do next.</p>
        )}
      </div>
    </div>
  );
}

/* Floating contact dock: contact info on every screen ------------------ */
export function ContactDock() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <div className={`av-dock${visible || open ? " is-visible" : ""}${open ? " is-open" : ""}`}>
      <div className="av-dock-panel" id="av-dock-panel" hidden={!open}>
        <p className="av-dock-title">Talk to a real person</p>
        <a href={avena.phoneHref} className="av-dock-row">
          <Svg name="phone" size={18} /> {avena.phone}
        </a>
        <a href={avena.emailHref} className="av-dock-row">
          <Svg name="mail" size={18} /> {avena.email}
        </a>
        <div className="av-dock-social">
          <a href={avena.instagram} aria-label="Avena on Instagram" target="_blank" rel="noopener noreferrer">
            <Svg name="ig" size={18} />
          </a>
          <a href={avena.facebook} aria-label="Avena on Facebook" target="_blank" rel="noopener noreferrer">
            <Svg name="fb" size={18} />
          </a>
          <a href="#contact" className="av-btn av-btn-primary av-btn-sm" onClick={() => setOpen(false)}>
            Book a consult
          </a>
        </div>
      </div>
      <button type="button" className="av-dock-btn" aria-expanded={open} aria-controls="av-dock-panel" onClick={() => setOpen(!open)}>
        <Svg name={open ? "close" : "chat"} size={20} />
        <span>{open ? "Close" : "Reach us"}</span>
      </button>
    </div>
  );
}

/* Demo-only consult form -------------------------------------------- */
export function ConsultForm() {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="av-form av-form-sent" role="status">
        <h3 className="av-h3">Thanks, we&rsquo;ve got it.</h3>
        <p>
          This is a demo form, so nothing was sent. On the live site, someone from the Avena team would follow up to set
          up a consultation.
        </p>
        <button type="button" className="av-textlink" onClick={() => setSent(false)}>
          Reset the form
        </button>
      </div>
    );
  return (
    <form
      className="av-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <h3 className="av-h3">Request a consultation</h3>
      <div className="av-form-row">
        <label>
          First name
          <input type="text" name="first" autoComplete="given-name" required />
        </label>
        <label>
          Last name
          <input type="text" name="last" autoComplete="family-name" />
        </label>
      </div>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        <span>
          Phone <span className="av-opt">optional</span>
        </span>
        <input type="tel" name="phone" autoComplete="tel" />
      </label>
      <label>
        <span>
          What would you like help with? <span className="av-opt">optional</span>
        </span>
        <textarea name="note" rows={3} />
      </label>
      <button type="submit" className="av-btn av-btn-primary av-btn-block">
        Send my request <Svg name="arrow" size={18} />
      </button>
      <p className="av-form-note">Demo form. Nothing is sent from this preview.</p>
    </form>
  );
}

/* Review bar: switch versions and read the color rationale ------------- */
export function ReviewBar({ version }: { version: 1 | 2 }) {
  const [why, setWhy] = useState(false);
  const [embedded, setEmbedded] = useState(false);
  useEffect(() => {
    try {
      setEmbedded(window.self !== window.top);
    } catch {
      setEmbedded(true);
    }
  }, []);
  if (embedded) return null;
  return (
    <>
    <div className="av-review" role="region" aria-label="Demo review controls">
      <div className="av-review-inner">
        <Link href={BASE} className="av-review-label">
          ← LMR preview: two home page versions for Avena
        </Link>
        <div className="av-review-switch" role="group" aria-label="Choose a version">
          <Link href={`${BASE}/v1`} aria-current={version === 1 ? "page" : undefined}>
            Version 1<span className="av-review-sub"> · New palette</span>
          </Link>
          <Link href={`${BASE}/v2`} aria-current={version === 2 ? "page" : undefined}>
            Version 2<span className="av-review-sub"> · Current colors</span>
          </Link>
        </div>
        <button type="button" className="av-review-why" aria-expanded={why} aria-controls="av-review-pop" onClick={() => setWhy(!why)}>
          Why we suggest the new palette
        </button>
      </div>
      <div id="av-review-pop" className="av-review-pop" hidden={!why}>
        <p>Both versions share the same layout and content, so the colors are the only difference.</p>
        <ul>
          <li>Most of the five sites Jolie likes use warm neutrals and deep greens. Version 1 sits in that family.</li>
          <li>Navy plus pink split the attention. With cream and green, the moving hero and photos carry the color.</li>
          <li>The deep green passes contrast checks on buttons and small text, which the pink did not.</li>
          <li>The glow on the buttons stays in both versions.</li>
        </ul>
        <button type="button" className="av-textlink" onClick={() => setWhy(false)}>
          Close
        </button>
      </div>
    </div>
    <nav className="av-demo-pill" aria-label="Demo versions">
      <span>LMR demo</span>
      <Link href={`${BASE}/v1`} aria-current={version === 1 ? "page" : undefined}>
        Version 1
      </Link>
      <Link href={`${BASE}/v2`} aria-current={version === 2 ? "page" : undefined}>
        Version 2
      </Link>
    </nav>
    </>
  );
}
