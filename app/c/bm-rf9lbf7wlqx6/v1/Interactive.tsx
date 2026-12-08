"use client";

import Image from "next/image";
import { useState } from "react";
import { bm, conditions, matches, reviews, services, states, photos } from "../content";
import { Sun, useClock } from "../Shared";

const navLinks = [
  ["About", bm.about],
  ["Services", "#services"],
  ["Current Patients", bm.currentPatients],
  ["New Patients", bm.newPatients],
  ["Locations", "#states"],
  ["Blog", bm.blog],
  ["Contact", bm.contact],
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className={`bmd-nav${open ? " open" : ""}`} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="bmd-wrap">
        <div className="bar bmd-glass">
          <a className="logo" href="#top" aria-label="Blissful Minds home">
            <Sun className="logo-sun" />
            <span>Blissful <em>Minds</em></span>
          </a>
          <nav aria-label="Main">
            {navLinks.map(([l, h]) => (
              <a key={l} href={h}>{l}</a>
            ))}
          </nav>
          <div className="right">
            <a className="bmd-btn" href={bm.schedule}>Schedule</a>
            <button className="bmd-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="bmdMenu" onClick={() => setOpen(!open)}>
              <span />
            </button>
          </div>
        </div>
        <div className="bmd-menu bmd-glass" id="bmdMenu" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          {navLinks.map(([l, h]) => (
            <a key={l} href={h}>{l}</a>
          ))}
        </div>
      </div>
    </header>
  );
}

export function ServicePanels() {
  const [on, setOn] = useState(0);
  const imgs = [photos.tea, photos.shore];
  return (
    <div className="bmd-panels" data-rv>
      {services.map((s, i) => (
        <div
          key={s.key}
          className={`bmd-p${on === i ? " on" : ""}`}
          tabIndex={0}
          role="button"
          aria-expanded={on === i}
          onMouseEnter={() => setOn(i)}
          onFocus={() => setOn(i)}
          onClick={() => setOn(i)}
        >
          <Image src={`${imgs[i].src}?auto=format&fit=crop&w=1600&q=70`} alt="" fill sizes="(max-width: 760px) 100vw, 66vw" />
          <div className="in bmd-glass">
            <span className="age">{s.ages}</span>
            <h3>{s.name}</h3>
            <div className="more">
              <p>{s.body}</p>
              <a href={s.href}>Learn more about {s.short.toLowerCase()} →</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ConditionCloud() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="bmd-cloud">
      {conditions.map((c, i) => (
        <div key={c.name} className={`bmd-c${open === i ? " open" : ""}`}>
          <button aria-expanded={open === i} aria-controls={`bmdD${i}`} onClick={() => setOpen(open === i ? null : i)}>
            {c.name}
          </button>
          <div className="d" id={`bmdD${i}`}>
            <div>
              <p>{c.body}</p>
              <a href={c.href ?? bm.contact}>{c.href ? "Explore weight loss →" : "Speak with an expert →"}</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Matcher() {
  const [k, setK] = useState("anx");
  const m = matches.find((x) => x.key === k)!;
  return (
    <>
      <div className="bmd-chips" role="group" aria-label="Choose what's on your mind">
        {matches.map((x) => (
          <button key={x.key} className="bmd-chip" aria-pressed={x.key === k} onClick={() => setK(x.key)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="bmd-res" aria-live="polite" key={k}>
        <div>
          <span className="lab">{m.service}</span>
          <h3>{m.title}</h3>
          <p>{m.body}</p>
          <a className="bmd-btn" href={bm.schedule}>Schedule appointment →</a>
        </div>
        <ul>
          {m.points.map((p) => (
            <li key={p}><Sun className="tick" />{p}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function StatePicker() {
  const [cur, setCur] = useState(0);
  const s = states[cur];
  const clock = useClock(s.tz);
  const pick = (i: number) => {
    setCur(i);
    document.getElementById(`bmdT${i}`)?.focus();
  };
  return (
    <div className="bmd-stg">
      <div
        className="bmd-tabs"
        role="tablist"
        aria-label="Choose your state"
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); pick((cur + 1) % 3); }
          if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); pick((cur + 2) % 3); }
        }}
      >
        {states.map((x, i) => (
          <button key={x.ab} className="bmd-tab" role="tab" id={`bmdT${i}`} aria-selected={i === cur} aria-controls="bmdPanel" tabIndex={i === cur ? 0 : -1} onClick={() => setCur(i)}>
            <span><b>{x.name}</b><small>{x.city} office</small></span>
            <span className="ab" aria-hidden="true">{x.ab}</span>
          </button>
        ))}
      </div>
      <div className="bmd-panel" id="bmdPanel" role="tabpanel" aria-labelledby={`bmdT${cur}`} aria-live="polite">
        <div className="bmd-clock">
          <b suppressHydrationWarning>{clock.time || " "}</b>
          <span>{clock.day ? `${clock.day} in ${s.city}` : s.city}</span>
        </div>
        <p className="lead">Telemedicine appointments in {s.name} from the comfort of your home, with after-hours, weekend and same-day scheduling.</p>
        <div className="bmd-rows">
          <div>Office<strong>{s.street}, {s.locality}, {s.ab} {s.postal}</strong></div>
          <div>Direct line<strong><a href={`tel:+1${s.phone.replace(/\D/g, "")}`}>{s.phone}</a></strong></div>
        </div>
        <div><a className="bmd-btn" href={bm.schedule}>Schedule in {s.name} →</a></div>
      </div>
    </div>
  );
}

export function ReviewBelt() {
  const [full, setFull] = useState<Set<number>>(new Set());
  const card = (r: (typeof reviews)[number], i: number, dup: boolean) => (
    <article key={`${dup ? "d" : "r"}${i}`} className={`bmd-r${full.has(i) ? " full" : ""}`} aria-hidden={dup || undefined}>
      <div className="s" aria-label="5 out of 5 stars">★★★★★</div>
      <p>“{r.text}”</p>
      {r.text.length > 320 ? (
        <button
          tabIndex={dup ? -1 : undefined}
          onClick={() => setFull((f) => { const n = new Set(f); if (n.has(i)) n.delete(i); else n.add(i); return n; })}
        >
          {full.has(i) ? "Show less" : "Read full review"}
        </button>
      ) : null}
      <span className="who">Blissful Minds patient</span>
    </article>
  );
  return (
    <div className="bmd-belt">
      {reviews.map((r, i) => card(r, i, false))}
      {reviews.map((r, i) => card(r, i, true))}
    </div>
  );
}
