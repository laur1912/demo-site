"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { checkIn, surface, underneath, audiences, team } from "../content";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function PageEffects() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".acc .header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const els = document.querySelectorAll<HTMLElement>(".acc [data-reveal]");
    let io: IntersectionObserver | undefined;
    if (reduced() || !("IntersectionObserver" in window)) {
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
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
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

export function CheckIn({ startHref }: { startHref: string }) {
  const [picked, setPicked] = useState<number[]>([]);
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const n = picked.length;
  return (
    <div className="checkin" data-reveal>
      <div className="checkin-head">
        <h3>When stress may be asking for more attention</h3>
        <p id="checkin-hint">Tap anything that sounds familiar.</p>
      </div>
      <ul className="checkin-list" aria-describedby="checkin-hint">
        {checkIn.map((c, i) => (
          <li key={c}>
            <button type="button" aria-pressed={picked.includes(i)} onClick={() => toggle(i)}>
              <span className="box" aria-hidden="true" />
              {c}
            </button>
          </li>
        ))}
      </ul>
      <div className="checkin-result" aria-live="polite">
        {n === 0 && <p>This is a gentle check-in, not a diagnosis.</p>}
        {n === 1 && <p>Even one of these is worth paying attention to. You don&apos;t need a crisis to reach out.</p>}
        {n >= 2 && (
          <>
            <p>
              <strong>{n} of {checkIn.length}</strong> sound familiar. That&apos;s a lot to carry on your own. A short call can help you sort out what kind of
              support fits.
            </p>
            <a className="btn btn-navy btn-sm" href={startHref}>Talk with our team</a>
          </>
        )}
        <p className="crisis">If you&apos;re in crisis, call or text 988 any time.</p>
      </div>
    </div>
  );
}

export function Surface() {
  const [below, setBelow] = useState(false);
  return (
    <div className={`surface ${below ? "is-below" : ""}`} data-reveal>
      <div className="surface-top">
        <p className="surface-label">What you notice</p>
        <ul>
          {surface.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <svg className="surface-line" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 20 C 75 0 150 40 225 20 C 300 0 375 40 450 20 C 525 0 600 40 600 20 L600 40 L0 40 Z" />
      </svg>
      <div className="surface-bottom" id="underneath" hidden={!below}>
        <p className="surface-label">What&apos;s often underneath</p>
        <ul>
          {underneath.map((s, i) => (
            <li key={s} style={{ transitionDelay: `${i * 70}ms` }}>
              {s}
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="surface-btn" aria-expanded={below} aria-controls="underneath" onClick={() => setBelow((b) => !b)}>
        {below ? "Back to the surface" : "Look below the surface"}
      </button>
    </div>
  );
}

export function AudienceTabs({ servicesHref }: { servicesHref: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % audiences.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + audiences.length) % audiences.length;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="tabs">
      <div role="tablist" aria-label="Who we help" className="tablist">
        {audiences.map((a, i) => (
          <button
            key={a.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${a.key}`}
            aria-selected={active === i}
            aria-controls={`panel-${a.key}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {a.label}
          </button>
        ))}
      </div>
      {audiences.map((a, i) => (
        <div
          key={a.key}
          role="tabpanel"
          id={`panel-${a.key}`}
          aria-labelledby={`tab-${a.key}`}
          hidden={active !== i}
          className="tabpanel"
        >
          <div>
            <h3>{a.title}</h3>
            <p>{a.body}</p>
          </div>
          <div className="maybe">
            <p className="maybe-h">This might be you if…</p>
            <ul>
              {a.signs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a className="btn btn-navy" href={servicesHref}>{a.cta}</a>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TeamCarousel({ startHref, teamHref }: { startHref: string; teamHref: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduced() ? "auto" : "smooth" });
  };
  return (
    <div className="carousel">
      <div className="wrap carousel-controls">
        <a className="text-link" href={teamHref}>See the full team</a>
        <div>
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous therapists">
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next therapists">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <ul className="track" ref={track} aria-label="Our therapists">
        <li className="match-card">
          <p className="kicker light">Not sure who to choose?</p>
          <h3>Tell us a little about what&apos;s going on.</h3>
          <p>We&apos;ll match you with the therapist who fits best.</p>
          <a className="btn btn-gold" href={startHref}>Help me find a fit</a>
        </li>
        {team.map((t) => (
          <li key={t.name} className="person">
            <div className="person-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.photo} alt={`${t.name}, ${t.creds}`} loading="lazy" decoding="async" />
            </div>
            <h3>{t.name}</h3>
            <p className="creds">{t.creds}</p>
            <p>{t.line}</p>
            <a className="text-link" href={teamHref}>
              Meet {t.name.split(" ")[0]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
