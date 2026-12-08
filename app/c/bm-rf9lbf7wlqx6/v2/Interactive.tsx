"use client";

import { useState } from "react";
import { bm, conditions, conditionGroups, reviews, states } from "../content";
import { Sun, useClock } from "../Shared";

const links = [
  ["Psychiatry", "#care"],
  ["Weight loss", "#care"],
  ["How it works", "#how"],
  ["Conditions", "#conditions"],
  ["Questions", "#faq"],
  ["Locations", "#desk"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={`v2-head${open ? " open" : ""}`} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="v2-wrap row">
        <a href="#top" className="mark" aria-label="Blissful Minds home">
          <Sun className="mark-sun" />
          <span>Blissful Minds</span>
        </a>
        <nav aria-label="Main" className="links">
          {links.map(([l, h]) => <a key={l} href={h}>{l}</a>)}
        </nav>
        <div className="acts">
          <a className="v2-link" href={bm.currentPatients}>Patient portal</a>
          <a className="v2-btn" href={bm.schedule}>Book a visit</a>
          <button className="burger" aria-expanded={open} aria-controls="v2menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span />
          </button>
        </div>
      </div>
      <div id="v2menu" className="menu" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {links.map(([l, h]) => <a key={l} href={h}>{l}</a>)}
        <a href={bm.currentPatients}>Patient portal</a>
      </div>
    </header>
  );
}

function DeskRow({ i }: { i: number }) {
  const s = states[i];
  const c = useClock(s.tz);
  const after = c.hour !== null && (c.hour < 8 || c.hour >= 17);
  return (
    <li>
      <span className="ab" aria-hidden="true">{s.ab}</span>
      <span className="who"><b>{s.name}</b><small>{s.city} office</small></span>
      <span className="t" suppressHydrationWarning>
        <b>{c.time || " "}</b>
        <small>{c.hour === null ? " " : after ? "After-hours visits offered" : "Same-day visits offered"}</small>
      </span>
      <a className="call" href={`tel:+1${s.phone.replace(/\D/g, "")}`} aria-label={`Call the ${s.name} office, ${s.phone}`}>{s.phone}</a>
    </li>
  );
}

export function CareDesk() {
  return (
    <div className="desk" aria-labelledby="desk-h">
      <div className="desk-top">
        <p id="desk-h">Right now at our offices</p>
        <span className="dot" aria-hidden="true" />
      </div>
      <ul>{states.map((s, i) => <DeskRow key={s.ab} i={i} />)}</ul>
      <a className="desk-cta" href={bm.schedule}>Start your online intake <span aria-hidden="true">→</span></a>
    </div>
  );
}

export function ConditionIndex() {
  const [g, setG] = useState<string>("All");
  const list = g === "All" ? conditions : conditions.filter((c) => c.group === g);
  const [sel, setSel] = useState(conditions[1].name);
  const cur = conditions.find((c) => c.name === sel) ?? list[0];
  const groups = ["All", ...conditionGroups];
  return (
    <div className="idx">
      <div className="filters" role="group" aria-label="Filter conditions">
        {groups.map((x) => (
          <button key={x} aria-pressed={g === x} onClick={() => { setG(x); const first = x === "All" ? conditions[0] : conditions.find((c) => c.group === x); if (first) setSel(first.name); }}>
            {x}
            <span>{x === "All" ? conditions.length : conditions.filter((c) => c.group === x).length}</span>
          </button>
        ))}
      </div>
      <div className="idx-grid">
        <ul className="names">
          {list.map((c) => (
            <li key={c.name}>
              <button aria-pressed={c.name === cur.name} onClick={() => setSel(c.name)}>
                <span>{c.name}</span><small>{c.group}</small>
              </button>
            </li>
          ))}
        </ul>
        <div className="card" aria-live="polite" key={cur.name}>
          <Sun className="card-sun" />
          <small>{cur.group}</small>
          <h3>{cur.name}</h3>
          <p>{cur.body}</p>
          <a className="v2-btn" href={cur.href ?? bm.schedule}>{cur.href ? "See the weight loss program" : "Book a video visit"} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  );
}

export function ReviewWall() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="wall">
      {reviews.map((r, i) => (
        <figure key={i} className={`q q${i}${open === i ? " open" : ""}`}>
          <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>
            <p className="pull">“{r.pull}”</p>
            <p className="full" id={`rv${i}`} hidden={open !== i}>{r.text}</p>
          </blockquote>
          <figcaption>
            <span>Blissful Minds patient</span>
            <button aria-expanded={open === i} aria-controls={`rv${i}`} onClick={() => setOpen(open === i ? null : i)}>
              {open === i ? "Close" : "Full review"}
            </button>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
