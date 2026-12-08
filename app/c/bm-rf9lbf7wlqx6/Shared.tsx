"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BASE } from "./content";

/** The Blissful Minds sun: rays around a smiling face, drawn as line art. */
export function Sun({ className, title }: { className?: string; title?: string }) {
  const rays = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    const r1 = 30;
    const r2 = i % 2 ? 44 : 50;
    return (
      <line
        key={i}
        x1={60 + Math.cos(a) * r1}
        y1={60 + Math.sin(a) * r1}
        x2={60 + Math.cos(a) * r2}
        y2={60 + Math.sin(a) * r2}
      />
    );
  });
  return (
    <svg viewBox="0 0 120 120" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      {title ? <title>{title}</title> : null}
      {rays}
      <circle cx="60" cy="60" r="22" />
      <circle cx="52.5" cy="56" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="67.5" cy="56" r="1.6" fill="currentColor" stroke="none" />
      <path d="M50 64c5 6 15 6 20 0" />
    </svg>
  );
}

/** Scroll reveal for any element with data-rv inside the root selector. */
export function Reveal({ root }: { root: string }) {
  useEffect(() => {
    const doc = document.documentElement;
    doc.classList.add("bm-js");
    const els = document.querySelectorAll<HTMLElement>(`${root} [data-rv]`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [root]);
  return null;
}

/** Local time in a time zone, ticking every 15s. Renders a placeholder on the server. */
export function useClock(tz: string) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const fmt = (o: Intl.DateTimeFormatOptions) => (now ? new Intl.DateTimeFormat("en-US", { timeZone: tz, ...o }).format(now) : "");
  return {
    time: fmt({ hour: "numeric", minute: "2-digit" }),
    day: fmt({ weekday: "long" }),
    hour: now ? Number(new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", hourCycle: "h23" }).format(now)) : null,
  };
}

/** Small LMR pill to flip between the two directions. Not part of the client's design. */
export function DemoSwitch({ current }: { current: 1 | 2 }) {
  return (
    <nav className="bm-demo" aria-label="Demo versions">
      <span>LMR demo</span>
      <Link href={`${BASE}/v1`} aria-current={current === 1 ? "page" : undefined}>Version 1</Link>
      <Link href={`${BASE}/v2`} aria-current={current === 2 ? "page" : undefined}>Version 2</Link>
    </nav>
  );
}
