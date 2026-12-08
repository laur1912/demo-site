"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { contact, faqs, journey, offices, plans, rates, reviews, services, type ServiceKey } from "./content";

const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Scroll reveals, header state and scroll progress (as --hope-p on <html>). */
export function PageEffects({ scope }: { scope: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(scope);
    if (!root) return;
    const header = root.querySelector<HTMLElement>("[data-header]");
    const onScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--hope-p", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const els = root.querySelectorAll<HTMLElement>("[data-reveal]");
    let io: IntersectionObserver | undefined;
    if (reduce() || !("IntersectionObserver" in window)) els.forEach((el) => el.classList.add("is-in"));
    else {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px" },
      );
      els.forEach((el) => io!.observe(el));
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [scope]);
  return null;
}

/* ------------------------------------------------------------------ */
/* V1 hero matcher: who, where, insurance, then a plain summary        */
/* ------------------------------------------------------------------ */
export function Matcher() {
  const [who, setWho] = useState<ServiceKey | null>(null);
  const [where, setWhere] = useState<string | null>(null);
  const [plan, setPlan] = useState("");
  const step = !who ? 1 : !where ? 2 : 3;
  const svc = services.find((s) => s.key === who);
  const whereLabel = where === "online" ? "online from home" : offices.find((o) => o.hood === where)?.hood + " office";
  const planNote =
    plan === "" ? null : plan === "self"
      ? "Self-pay is $155 with a licensed therapist or $120 with an associate."
      : plan === "other"
        ? "We'll check your out of network benefits for you."
        : `${plan} is in network. We'll check your benefits before your first visit.`;

  return (
    <div className="m" aria-live="polite">
      <div className="m__top">
        <span className="m__label">Find your therapist</span>
        <span className="m__steps" aria-label={`Step ${step} of 3`}>
          {[1, 2, 3].map((n) => (
            <i key={n} className={n <= step ? "on" : ""} />
          ))}
        </span>
      </div>

      <p className="m__hint">Three quick taps, no sign-up. We'll show you what to expect.</p>
      <fieldset className="m__q">
        <legend>Who is therapy for?</legend>
        <div className="m__opts">
          {services.map((s) => (
            <button key={s.key} type="button" aria-pressed={who === s.key} onClick={() => setWho(s.key)}>
              {s.who}
            </button>
          ))}
        </div>
      </fieldset>

      {who && (
        <fieldset className="m__q m__in">
          <legend>Where would you like to meet?</legend>
          <div className="m__opts">
            <button type="button" aria-pressed={where === "online"} onClick={() => setWhere("online")}>
              Online
            </button>
            {offices.map((o) => (
              <button key={o.hood} type="button" aria-pressed={where === o.hood} onClick={() => setWhere(o.hood)}>
                {o.hood}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {who && where && (
        <div className="m__q m__in">
          <label htmlFor="m-plan" className="m__legend">
            How will you pay?
          </label>
          <select id="m-plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
            <option value="">Choose your insurance</option>
            {plans.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
            <option value="other">Another PPO plan</option>
            <option value="self">I'll pay myself</option>
          </select>
        </div>
      )}

      {who && where && plan && svc && (
        <div className="m__result m__in">
          <p>
            <b>{svc.name}</b>, {whereLabel}. {planNote} Most clients are matched within 48 hours.
          </p>
          <a className="btn btn--sun" href="#book">
            Book my first session
          </a>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* V1 journey: the sun climbs an arc as you pick each step             */
/* ------------------------------------------------------------------ */
export function SunArc() {
  const [i, setI] = useState(0);
  const pts = [
    [8, 92],
    [34, 40],
    [66, 40],
    [92, 92],
  ];
  // sun rides a semicircle-ish path, rising to its peak at HOPE
  const sunPos = [
    [10, 88],
    [32, 44],
    [60, 18],
    [88, 6],
  ][i];
  const j = journey[i];
  return (
    <div className="arc">
      <div className="arc__sky" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 96 Q 50 -30 100 96" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1.4 1.6" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="arc__sun" style={{ left: `${sunPos[0]}%`, top: `${sunPos[1]}%` }} />
        <svg className="arc__waves" viewBox="0 0 400 40" preserveAspectRatio="none">
          <path d="M0 14 Q 25 4 50 14 T 100 14 T 150 14 T 200 14 T 250 14 T 300 14 T 350 14 T 400 14" />
          <path d="M20 28 Q 45 18 70 28 T 120 28 T 170 28 T 220 28 T 270 28 T 320 28 T 370 28" />
        </svg>
      </div>
      <div className="arc__tabs" role="tablist" aria-label="What therapy looks like at HOPE">
        {journey.map((s, n) => (
          <button
            key={s.word}
            role="tab"
            id={`arc-tab-${n}`}
            aria-selected={i === n}
            aria-controls="arc-panel"
            onClick={() => setI(n)}
            style={{ ["--x" as string]: pts[n][0] }}
          >
            <b>{s.word}</b>
            <span>{s.tail}</span>
          </button>
        ))}
      </div>
      <div className="arc__panel" id="arc-panel" role="tabpanel" aria-labelledby={`arc-tab-${i}`} key={i}>
        <h3>{j.title}</h3>
        <p>{j.body}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* V1 insurance: tap a plan                                            */
/* ------------------------------------------------------------------ */
export function InsuranceChips() {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <div className="ins">
      <div className="ins__chips">
        {plans.map((p) => (
          <button key={p} type="button" aria-pressed={sel === p} onClick={() => setSel(p)}>
            {sel === p && <span aria-hidden="true">✓ </span>}
            {p}
          </button>
        ))}
        <button type="button" className="ins__other" aria-pressed={sel === "other"} onClick={() => setSel("other")}>
          I don't see my plan
        </button>
      </div>
      <div className="ins__answer" aria-live="polite">
        {!sel && <p>Tap your plan to find out.</p>}
        {sel && sel !== "other" && (
          <p>
            <b>Yes, we're in network with {sel}.</b> You pay only your copay or deductible, and our intake team checks
            your benefits before your first visit. Some plans need a referral first, so we'll let you know.
          </p>
        )}
        {sel === "other" && (
          <p>
            <b>You may still be covered.</b> We offer out of network benefits for PPO plans and will check them for you.
            Paying yourself? Sessions are {rates[0].price} with a licensed therapist or {rates[1].price} with an
            associate.
          </p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* V2 insurance: type your plan                                        */
/* ------------------------------------------------------------------ */
export function InsuranceSearch() {
  const [q, setQ] = useState("");
  const id = useId();
  const norm = q.trim().toLowerCase();
  const hits = useMemo(
    () => (norm.length < 2 ? [] : plans.filter((p) => p.toLowerCase().replace(/[()]/g, "").includes(norm))),
    [norm],
  );
  const alias: Record<string, string> = { cigna: "Evernorth (formerly Cigna)", uhc: "Optum (formerly UHC)", united: "Optum (formerly UHC)", unitedhealthcare: "Optum (formerly UHC)", magellan: "Blue Shield (Magellan)" };
  const aliasHit = Object.entries(alias).find(([k]) => norm.length >= 3 && k.startsWith(norm))?.[1];
  const match = hits[0] ?? aliasHit;
  return (
    <div className="isearch">
      <label htmlFor={id}>Type your insurance</label>
      <input id={id} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Aetna, Kaiser, Cigna…" autoComplete="off" />
      <div className="isearch__out" aria-live="polite">
        {norm.length < 2 && <p className="isearch__hint">We're in network with {plans.length} plans, plus out of network PPO.</p>}
        {norm.length >= 2 && match && (
          <p className="isearch__yes">
            <span aria-hidden="true">✓</span> <b>{match}</b> is in network. We'll check your benefits for you before
            your first visit.
          </p>
        )}
        {norm.length >= 2 && !match && (
          <p className="isearch__maybe">
            We don't see that one in network, but PPO plans often have out of network benefits. We'll check for you, or
            you can pay {rates[0].price} (licensed) or {rates[1].price} (associate) per session.
          </p>
        )}
      </div>
      <ul className="isearch__all" aria-label="Plans we accept">
        {plans.map((p) => (
          <li key={p} className={match === p ? "hit" : ""}>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Office map: stylized SoCal coast with pins                          */
/* ------------------------------------------------------------------ */
export function OfficeMap({ variant }: { variant: "v1" | "v2" }) {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className={`omap omap--${variant}`}>
      <div className="omap__map" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="omap__land" d="M0 0 H100 V100 H64 C60 94 56 90 52 86 C46 80 44 74 42 68 C40 60 36 52 30 46 C24 40 16 36 10 30 C6 26 2 22 0 18 Z" />
          <path className="omap__coast" d="M64 100 C60 94 56 90 52 86 C46 80 44 74 42 68 C40 60 36 52 30 46 C24 40 16 36 10 30 C6 26 2 22 0 18" />
        </svg>
        {offices.map((o, i) => (
          <span key={o.hood} className={`omap__pin ${on === i ? "on" : ""}`} style={{ left: `${o.x}%`, top: `${o.y}%` }}>
            <i />
            <em>{o.hood}</em>
          </span>
        ))}
        <span className="omap__sea">Pacific</span>
      </div>
      <ul className="omap__list">
        {offices.map((o, i) => (
          <li key={o.hood} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(i)} onBlur={() => setOn(null)}>
            <small>{o.region}</small>
            <b>{o.hood}</b>
            <span>
              {o.street}
              <br />
              {o.city}, CA {o.zip}
            </span>
            <a href={o.map} target="_blank" rel="noopener noreferrer">
              Get directions<span className="hope-sr"> to the {o.hood} office (opens Google Maps)</span>
            </a>
          </li>
        ))}
        <li className="omap__online">
          <small>Anywhere in California</small>
          <b>Online</b>
          <span>Video sessions from home, on a schedule that works for you.</span>
          <a href="#book">Book online therapy</a>
        </li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* V2: ask a question, get the short answer                            */
/* ------------------------------------------------------------------ */
const askList = [
  { label: "How fast can I start?", i: 0 },
  { label: "Do you take my insurance?", i: 1 },
  { label: "What if I pay myself?", i: 2 },
  { label: "Where are you?", i: 3 },
  { label: "¿Hablan español?", i: 5 },
  { label: "Can my kid come?", i: 6 },
];
export function QuickAsk() {
  const [i, setI] = useState(0);
  const f = faqs[askList[i].i];
  return (
    <div className="ask">
      <div className="ask__chips" role="tablist" aria-label="Common questions">
        {askList.map((a, n) => (
          <button key={a.label} role="tab" id={`ask-${n}`} aria-selected={i === n} aria-controls="ask-panel" onClick={() => setI(n)}>
            {a.label}
          </button>
        ))}
      </div>
      <div className="ask__thread" id="ask-panel" role="tabpanel" aria-labelledby={`ask-${i}`}>
        <p className="ask__q" key={`q${i}`}>{f.q}</p>
        <p className="ask__a hope-answer" key={`a${i}`}>
          {f.a}
        </p>
      </div>
    </div>
  );
}

/* V2: the four words, big, one open at a time */
export function WordRows() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="words">
      {journey.map((s, n) => (
        <li key={s.word} className={open === n ? "open" : ""}>
          <button type="button" aria-expanded={open === n} aria-controls={`word-${n}`} onClick={() => setOpen(n)}>
            <span className="words__n">0{n + 1}</span>
            <span className="words__w">{s.word}</span>
            <span className="words__t">{s.tail}</span>
          </button>
          <div className="words__body" id={`word-${n}`} hidden={open !== n}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* V2: one review at a time */
export function ReviewRotator() {
  const [i, setI] = useState(0);
  const timer = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduce() || paused) return;
    timer.current = window.setTimeout(() => setI((n) => (n + 1) % reviews.length), 7000);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [i, paused]);
  return (
    <figure className="rot" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <blockquote key={i}>“{reviews[i]}”</blockquote>
      <figcaption>
        <span>Client review, name withheld for privacy</span>
        <span className="rot__nav">
          <button type="button" aria-label="Previous review" onClick={() => setI((i - 1 + reviews.length) % reviews.length)}>
            ←
          </button>
          <span aria-live="polite">
            {i + 1} / {reviews.length}
          </span>
          <button type="button" aria-label="Next review" onClick={() => setI((i + 1) % reviews.length)}>
            →
          </button>
          <button type="button" className="rot__pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            {paused ? "Play" : "Pause"}
          </button>
        </span>
      </figcaption>
    </figure>
  );
}

/* Booking form (demo: does not send) */
export function BookForm() {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="book__done" role="status">
        <b>Thanks. This is a demo, so nothing was sent.</b>
        <span>
          On the live site, our intake team would reach out within one business day. You can also call{" "}
          <a href={`tel:${contact.tel}`}>{contact.phone}</a>.
        </span>
      </div>
    );
  return (
    <form
      className="book__form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label>
        Your name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Phone or email
        <input name="contact" autoComplete="email" required />
      </label>
      <label>
        Therapy for
        <select name="for" defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {services.map((s) => (
            <option key={s.key}>{s.name}</option>
          ))}
        </select>
      </label>
      <label>
        Insurance
        <select name="plan" defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {plans.map((p) => (
            <option key={p}>{p}</option>
          ))}
          <option>Other PPO</option>
          <option>Self-pay</option>
        </select>
      </label>
      <label className="book__wide">
        What brings you in? <small>(optional)</small>
        <textarea name="note" rows={3} />
      </label>
      <button className="btn btn--sun book__wide" type="submit">
        Request my match
      </button>
      <p className="book__fine book__wide">Your information is private and confidential. We can't schedule walk-ins, since our offices have no front desk.</p>
    </form>
  );
}
