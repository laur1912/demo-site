"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { brand, concerns, insurers, picker, steps } from "./content";

/* Fades sections in as they scroll into view. Respects reduced motion. */
export function PageEffects() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".mh [data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* ---------- What happens after you reach out (tabs) ---------- */
export function StepTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  function onKey(e: React.KeyboardEvent, i: number) {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % steps.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + steps.length) % steps.length;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  const s = steps[active];
  return (
    <div className="mh-tabs">
      <div role="tablist" aria-label="Steps after you reach out" className="mh-tablist">
        {steps.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${base}-panel`}
            tabIndex={active === i ? 0 : -1}
            className="mh-tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="mh-tab-num">{i + 1}</span>
            <span className="mh-tab-label">{t.label}</span>
            <span className="mh-tab-tag">{t.tag}</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${active}`}
        className="mh-tabpanel"
        key={s.key}
      >
        <div>
          <p className="mh-eyebrow">Step {active + 1} of 3</p>
          <h3 className="mh-h3">{s.title}</h3>
          <p className="mh-tab-body">{s.body}</p>
          <a href={s.cta.href} className="mh-btn mh-btn-solid">
            {s.cta.label}
          </a>
        </div>
        <ul className="mh-checks">
          {s.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        {active < steps.length - 1 && (
          <button type="button" className="mh-next" onClick={() => setActive(active + 1)}>
            Next: {steps[active + 1].label} <span aria-hidden="true">&rarr;</span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- Not sure what you need? ---------- */
export function NeedPicker() {
  const [pick, setPick] = useState<number | null>(null);
  const p = pick === null ? null : picker[pick];
  return (
    <div className="mh-picker">
      <fieldset className="mh-picker-options">
        <legend className="mh-picker-q">Which sounds most like you right now?</legend>
        {picker.map((o, i) => (
          <label key={o.feel} className={`mh-feel ${pick === i ? "is-on" : ""}`}>
            <input type="radio" name="feel" checked={pick === i} onChange={() => setPick(i)} />
            <span>{o.feel}</span>
          </label>
        ))}
      </fieldset>
      <div className="mh-picker-result" aria-live="polite">
        {p ? (
          <div className="mh-start-card" key={p.start}>
            <p className="mh-eyebrow">Where we&rsquo;d likely start</p>
            <h3 className="mh-h3">{p.start}</h3>
            <p>{p.why}</p>
            <p className="mh-who">{p.who}</p>
            <a href="#form" className="mh-btn mh-btn-solid">
              Book a free consult
            </a>
          </div>
        ) : (
          <div className="mh-start-empty">
            <SunMark />
            <p>Pick one and we&rsquo;ll show you where most people like you begin.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SunMark() {
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={i}
          cx="32"
          cy="14"
          rx="5"
          ry="11"
          fill="currentColor"
          opacity={0.35 + (i % 3) * 0.2}
          transform={`rotate(${i * 30} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="9" fill="var(--mh-plum)" />
    </svg>
  );
}

/* ---------- Contact form (front end only) ---------- */
type Errors = Partial<Record<"name" | "contact" | "consent", string>>;

export function ContactForm() {
  const [sent, setSent] = useState<null | { name: string; method: string }>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [method, setMethod] = useState("call");
  const [chosen, setChosen] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const errRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  function toggle(c: string) {
    setChosen((cur) => (cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const next: Errors = {};
    if (!name) next.name = "Add a first name so we know who to ask for.";
    if (method === "email" && !/^\S+@\S+\.\S+$/.test(email)) next.contact = "Add an email address so we can write back.";
    if (method !== "email" && phone.replace(/\D/g, "").length < 10) next.contact = "Add a 10-digit phone number so we can reach you.";
    if (!fd.get("consent")) next.consent = "Please confirm you are not in crisis right now.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => errRef.current?.focus());
      return;
    }
    // Demo only: nothing is sent. A live site would post to the practice's
    // HIPAA-compliant intake tool here.
    setSent({ name: name.split(" ")[0], method });
  }

  if (sent) {
    return (
      <div className="mh-done" tabIndex={-1} ref={doneRef} role="status">
        <SunMark />
        <h3 className="mh-h3">Thank you, {sent.name}. On a real site, your note would now be with Nadia.</h3>
        <p>
          On a live site she would {sent.method === "email" ? "email" : sent.method === "text" ? "text" : "call"} you within one business
          day. Messages sent before 3 pm usually hear back the same day.
        </p>
        <ol className="mh-done-steps">
          <li>Nadia checks your insurance benefits.</li>
          <li>She calls for your free 15-minute consult.</li>
          <li>You book a first session, usually within a week.</li>
        </ol>
        <p className="mh-demo-note">This is a sample form on a demo page. Nothing was sent or saved, and no one will contact you.</p>
        <button
          type="button"
          className="mh-btn mh-btn-ghost"
          onClick={() => {
            setSent(null);
            setChosen([]);
          }}
        >
          Start a new message
        </button>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form ref={formRef} className="mh-form" onSubmit={onSubmit} noValidate aria-describedby="mh-sample-note mh-form-note">
      <p className="mh-sample" id="mh-sample-note">
        <strong>Sample form.</strong> This is a demo page for a made-up practice. Nothing you type here is sent or
        saved.
      </p>
      {hasErrors && (
        <div className="mh-error-box" role="alert" tabIndex={-1} ref={errRef}>
          <strong>A couple of things to fix:</strong>
          <ul>
            {Object.values(errors).map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mh-row">
        <div className="mh-field">
          <label htmlFor="mh-name">
            First name <span className="mh-req">required</span>
          </label>
          <input
            id="mh-name"
            name="name"
            autoComplete="given-name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "mh-name-err" : undefined}
          />
          {errors.name && (
            <p className="mh-err" id="mh-name-err">
              {errors.name}
            </p>
          )}
        </div>
        <div className="mh-field">
          <label htmlFor="mh-pronouns">
            Pronouns <span className="mh-opt">optional</span>
          </label>
          <input id="mh-pronouns" name="pronouns" placeholder="she/her, they/them..." />
        </div>
      </div>

      <fieldset className="mh-field mh-seg">
        <legend>Best way to reach you</legend>
        <div className="mh-seg-row">
          {[
            ["call", "Call me"],
            ["text", "Text me"],
            ["email", "Email me"],
          ].map(([v, l]) => (
            <label key={v} className={method === v ? "is-on" : ""}>
              <input type="radio" name="method" value={v} checked={method === v} onChange={() => setMethod(v)} />
              {l}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mh-row">
        <div className="mh-field">
          <label htmlFor="mh-phone">
            Phone {method !== "email" ? <span className="mh-req">required</span> : <span className="mh-opt">optional</span>}
          </label>
          <input
            id="mh-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={method !== "email" && !!errors.contact}
          />
        </div>
        <div className="mh-field">
          <label htmlFor="mh-email">
            Email {method === "email" ? <span className="mh-req">required</span> : <span className="mh-opt">optional</span>}
          </label>
          <input
            id="mh-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={method === "email" && !!errors.contact}
          />
        </div>
      </div>
      {errors.contact && <p className="mh-err">{errors.contact}</p>}

      <fieldset className="mh-field">
        <legend>
          What would you like help with? <span className="mh-opt">pick any</span>
        </legend>
        <div className="mh-chips">
          {concerns.map((c) => (
            <label key={c} className={`mh-chip ${chosen.includes(c) ? "is-on" : ""}`}>
              <input type="checkbox" name="concerns" value={c} checked={chosen.includes(c)} onChange={() => toggle(c)} />
              {c}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mh-row">
        <div className="mh-field">
          <label htmlFor="mh-format">Session format</label>
          <select id="mh-format" name="format" defaultValue="either">
            <option value="either">Either is fine</option>
            <option value="office">In person in Asheville</option>
            <option value="video">Video</option>
          </select>
        </div>
        <div className="mh-field">
          <label htmlFor="mh-ins">How will you pay?</label>
          <select id="mh-ins" name="insurance" defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {insurers.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mh-field">
        <label htmlFor="mh-msg">
          Anything you want us to know? <span className="mh-opt">optional</span>
        </label>
        <textarea
          id="mh-msg"
          name="message"
          rows={4}
          placeholder="A sentence or two is plenty. Good times to call are helpful too."
        />
      </div>

      <label className="mh-check">
        <input type="checkbox" name="voicemail" defaultChecked />
        <span>It&rsquo;s OK to leave a voicemail that mentions {brand.short}.</span>
      </label>
      <label className="mh-check">
        <input type="checkbox" name="consent" aria-invalid={!!errors.consent} />
        <span>
          I&rsquo;m not in crisis right now. If I am, I&rsquo;ll call or text <a href="tel:988">988</a>.
        </span>
      </label>
      {errors.consent && <p className="mh-err">{errors.consent}</p>}

      <div className="mh-submit-row">
        <button type="submit" className="mh-btn mh-btn-solid mh-btn-lg">
          Send to Nadia
        </button>
        <p id="mh-form-note" className="mh-form-note">
          Your details stay with our care team. No mailing lists, ever.
        </p>
      </div>
    </form>
  );
}
