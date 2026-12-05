"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Rich } from "./Rich";

// Reading progress, active table-of-contents item, and chart animation on scroll.
export function ArticleEffects() {
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".sb-progress");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-toc] a"));
    const targets = links
      .map((a) => ({ a, el: document.getElementById(a.hash.slice(1)) }))
      .filter((t): t is { a: HTMLAnchorElement; el: HTMLElement } => Boolean(t.el));

    const onScroll = () => {
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, window.scrollY / total)})`;
      let current: HTMLAnchorElement | null = null;
      for (const t of targets) if (t.el.getBoundingClientRect().top < 160) current = t.a;
      for (const t of targets) t.a.toggleAttribute("aria-current", t.a === current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const viz = document.querySelectorAll(".sb-viz");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) { e.target.classList.add("inview"); io.unobserve(e.target); }
      },
      { threshold: 0.3 },
    );
    viz.forEach((v) => io.observe(v));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return <div className="sb-progress" aria-hidden="true" />;
}

export function Tabs({ id, items }: { id: string; items: { label: string; body: ReactNode }[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="sb-tabs">
      <div className="sb-tablist" role="tablist">
        {items.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={on === i}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={on === i ? 0 : -1}
            className="sb-tab"
            onClick={() => setOn(i)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              const next = (on + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
              setOn(next);
              document.getElementById(`${id}-tab-${next}`)?.focus();
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t, i) => (
        // Every panel stays in the HTML so search and AI crawlers can read it.
        <div key={t.label} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={on !== i} className="sb-panel">
          {t.body}
        </div>
      ))}
    </div>
  );
}

export function Quiz({
  title,
  hint,
  questions,
  results,
}: {
  title: string;
  hint?: string;
  questions: string[];
  results: { min: number; title: string; text: string }[];
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const done = answers.every((a) => a !== null);
  const yes = answers.reduce<number>((n, a) => n + (a ?? 0), 0);
  const band = [...results].sort((a, b) => a.min - b.min).filter((r) => yes >= r.min).pop();
  return (
    <div className="sb-quiz">
      <h3>{title}</h3>
      {hint && <p className="sb-hint">{hint}</p>}
      {questions.map((q, i) => (
        <div className="sb-q" key={q} role="group" aria-label={q}>
          <span>{q}</span>
          <div className="sb-yn">
            {["Yes", "No"].map((label) => {
              const v = label === "Yes" ? 1 : 0;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={answers[i] === v}
                  onClick={() => setAnswers((prev) => prev.map((p, j) => (j === i ? v : p)))}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="sb-result" aria-live="polite">
        {done && band ? (
          <>
            <b>{band.title}</b>
            <p>{band.text}</p>
          </>
        ) : (
          <p className="sb-muted">Answer all {questions.length} to see your result.</p>
        )}
      </div>
    </div>
  );
}

export function Checklist({
  title,
  hint,
  items,
  label,
  high,
  low,
  highMsg,
}: {
  title: string;
  hint?: string;
  items: string[];
  label: string;
  high: number;
  low: string;
  highMsg: string;
}) {
  const [on, setOn] = useState<boolean[]>(items.map(() => false));
  const n = on.filter(Boolean).length;
  return (
    <div className="sb-check">
      <h3>{title}</h3>
      {hint && <p className="sb-hint">{hint}</p>}
      <ul>
        {items.map((it, i) => (
          <li key={it}>
            <button
              type="button"
              aria-pressed={on[i]}
              className="sb-ck"
              onClick={() => setOn((prev) => prev.map((p, j) => (j === i ? !p : p)))}
            >
              <span className="sb-box" aria-hidden="true" />
              <span>{it}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="sb-check-out" aria-live="polite">
        <b>
          {n} of {items.length} {label}.
        </b>{" "}
        {n >= high ? highMsg : low}
      </p>
    </div>
  );
}

export function Picker({ title, hint, options }: { title: string; hint?: string; options: { label: string; out: string }[] }) {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className="sb-pick">
      <h3>{title}</h3>
      {hint && <p className="sb-hint">{hint}</p>}
      <div className="sb-pick-grid">
        {options.map((o, i) => (
          <button key={o.label} type="button" aria-pressed={on === i} onClick={() => setOn(i)}>
            {o.label}
          </button>
        ))}
      </div>
      <div className="sb-pick-out" aria-live="polite">
        <p>{on === null ? "Pick one to see a suggestion." : <Rich text={options[on].out} />}</p>
      </div>
    </div>
  );
}

export function TopicFilter({ topics }: { topics: string[] }) {
  const [topic, setTopic] = useState("All");
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-topic]").forEach((el) => {
      el.hidden = topic !== "All" && el.dataset.topic !== topic;
    });
  }, [topic]);
  return (
    <div className="sb-chips" role="group" aria-label="Filter by topic">
      {["All", ...topics].map((t) => (
        <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}
