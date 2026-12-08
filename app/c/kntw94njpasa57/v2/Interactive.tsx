"use client";

import { useEffect, useId, useState } from "react";
import { surface, underneath, reviews } from "../content";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Effects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".tide");
    const top = document.querySelector<HTMLElement>(".tide .top");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root?.style.setProperty("--scroll", String(max > 0 ? window.scrollY / max : 0));
      top?.classList.toggle("is-solid", window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const els = document.querySelectorAll<HTMLElement>(".tide [data-reveal]");
    let io: IntersectionObserver | undefined;
    if (reduced() || !("IntersectionObserver" in window)) els.forEach((el) => el.classList.add("is-in"));
    else {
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

export function WordCycle({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="cycle">
      <span className="visually-hidden">{words.join(". ")}.</span>
      <span key={i} className="cycle-word" aria-hidden="true">
        {words[i]}.
      </span>
    </span>
  );
}

export function Tide() {
  const [level, setLevel] = useState(15);
  const id = useId();
  const depth = level / 100;
  return (
    <div className="tide-box" style={{ ["--depth" as string]: depth }} data-reveal>
      <div className="tide-sky">
        <p className="tide-label">What you notice</p>
        <ul>
          {surface.map((s, i) => (
            <li key={s} style={{ opacity: Math.max(0.25, 1 - depth * 1.1 + i * 0.05) }}>
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="tide-water">
        <svg className="tide-crest" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 30 C 150 0 300 60 450 30 C 600 0 750 60 900 30 C 1050 0 1200 60 1200 30 L1200 60 L0 60 Z" />
        </svg>
        <p className="tide-label">What&apos;s often underneath</p>
        <ul>
          {underneath.map((s, i) => {
            const shown = depth > 0.2 + i * 0.13;
            return (
              <li key={s} className={shown ? "is-shown" : ""} aria-hidden={!shown}>
                {s}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="tide-control">
        <label htmlFor={id}>Drag to look below the surface</label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
          aria-valuetext={depth > 0.8 ? "All the way down" : depth > 0.2 ? "Below the surface" : "At the surface"}
        />
      </div>
    </div>
  );
}

const who = ["Me", "My partner and me", "My teen", "My child"];
const what = ["Anxiety or stress", "Feeling low", "Relationships", "Trauma or grief", "A big change", "Not sure yet"];
const how = ["In person in Annapolis", "Online", "Either works"];

function Chips({ legend, options, value, onChange }: { legend: string; options: string[]; value: string; onChange: (v: string) => void }) {
  const name = useId();
  return (
    <fieldset className="chips">
      <legend>{legend}</legend>
      <div>
        {options.map((o) => (
          <label key={o} className={value === o ? "on" : ""}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function FitBuilder({ email, tel, phone }: { email: string; tel: string; phone: string }) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const forWhom: Record<string, string> = {
    Me: "for myself",
    "My partner and me": "for my partner and me",
    "My teen": "for my teen",
    "My child": "for my child",
  };
  const done = a && b && c;
  const note = done
    ? `Hi, I'm looking for therapy ${forWhom[a]}. The main thing is ${b === "Not sure yet" ? "something I can't name yet" : b.toLowerCase()}, and I'd prefer ${c === "Either works" ? "in person or online, either works" : c === "Online" ? "online sessions" : "in-person sessions in Annapolis"}. Could you help me find a good fit?`
    : "";
  const href = `mailto:${email}?subject=${encodeURIComponent("Help finding a therapist")}&body=${encodeURIComponent(note)}`;
  return (
    <div className="builder">
      <Chips legend="1. Who is therapy for?" options={who} value={a} onChange={setA} />
      <Chips legend="2. What's going on?" options={what} value={b} onChange={setB} />
      <Chips legend="3. How would you like to meet?" options={how} value={c} onChange={setC} />
      <div className={`note ${done ? "is-ready" : ""}`} aria-live="polite">
        {done ? (
          <>
            <p className="note-h">Your note to our intake team</p>
            <p className="note-body">{note}</p>
            <div className="note-actions">
              <a className="pill pill-sun" href={href}>Send this note</a>
              <a className="pill pill-line-dark" href={`tel:${tel}`}>Or call {phone}</a>
            </div>
          </>
        ) : (
          <p className="note-wait">Pick an answer for each question to build your note. Nothing is sent until you choose to send it.</p>
        )}
      </div>
    </div>
  );
}

export function ReviewRotator({ reviewsHref }: { reviewsHref: string }) {
  const [i, setI] = useState(0);
  const r = reviews[i];
  return (
    <div className="rotator" data-reveal>
      <p className="eyebrow">In their words</p>
      <figure aria-live="polite">
        <blockquote key={i}>{r.quote}</blockquote>
        <figcaption>
          <strong>{r.who}</strong>, {r.where}
        </figcaption>
      </figure>
      <div className="rotator-nav">
        {reviews.map((rv, n) => (
          <button key={rv.who} type="button" aria-label={`Review from ${rv.who}`} aria-pressed={n === i} onClick={() => setI(n)} />
        ))}
        <a href={reviewsHref}>Read more reviews</a>
      </div>
    </div>
  );
}
