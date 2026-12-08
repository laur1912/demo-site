"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { team, plans, planAnswer } from "../_shared/content";

const levels = [
  {
    label: "Glassy",
    amp: 3,
    freq: 1,
    title: "Calm water is a good time to start.",
    body: "Plenty of our clients start while life is steady, to work through a decision or get to know themselves better before the next storm.",
    cta: "Find a therapist for growth",
  },
  {
    label: "A little choppy",
    amp: 9,
    freq: 1.4,
    title: "Stress that won't settle down is worth talking about.",
    body: "Work pressure that follows you home, or sleep that keeps slipping. A few sessions of CBT or ACT can give you tools before small things pile up.",
    cta: "Talk to someone about stress",
  },
  {
    label: "Whitecaps",
    amp: 17,
    freq: 1.9,
    title: "When anxiety or low mood runs the day, you deserve steady support.",
    body: "Our therapists see anxiety, depression, burnout and ADHD every week. We'll match you with someone who fits and reply within 24 hours.",
    cta: "Get matched this week",
  },
  {
    label: "Rough seas",
    amp: 27,
    freq: 2.5,
    title: "Big waves call for a clinician with the right training.",
    body: "Trauma, panic, OCD or a crisis in your relationship. Tell us on the intake form and we'll match you with someone trained in EMDR or ERP.",
    cta: "Start the intake form",
  },
  {
    label: "Going under",
    amp: 38,
    freq: 3.2,
    title: "If you're thinking about ending your life, reach out right now.",
    body: "Call or text 988 to reach the Suicide and Crisis Lifeline, any time, day or night. If you're in immediate danger, call 911. When you're safe, we're here for ongoing care.",
    cta: "Call or text 988",
    crisis: true,
  },
];

function wavePath(amp: number, freq: number, phase: number, w = 1200, h = 140, mid = 74) {
  let d = `M0 ${mid}`;
  for (let x = 0; x <= w; x += 20) {
    const y = mid + Math.sin((x / w) * Math.PI * 2 * freq + phase) * amp + Math.sin((x / w) * Math.PI * 6 * freq + phase * 1.7) * amp * 0.18;
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return d + ` L${w} ${h} L0 ${h} Z`;
}

export function WaterCheck() {
  const [lvl, setLvl] = useState(1);
  const [phase, setPhase] = useState(0);
  const L = levels[lvl];
  const amp = useRef(L.amp);
  const freq = useRef(L.freq);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.012 + lvl * 0.006;
      setPhase(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [lvl]);

  // ease the wave height toward the chosen level
  amp.current += (L.amp - amp.current) * 0.08;
  freq.current += (L.freq - freq.current) * 0.08;
  const a = amp.current;
  const f = freq.current;
  const buoyY = 74 + Math.sin(Math.PI * 2 * f * 0.5 + phase) * a - 52;
  const tilt = Math.cos(Math.PI * 2 * f * 0.5 + phase) * a * 0.6;

  return (
    <div className="v2-water" data-level={lvl}>
      <div className="v2-water-top">
        <div>
          <p className="v2-kicker v2-kicker-light">Quick check-in</p>
          <h2 id="water-title">How's the water today?</h2>
        </div>
        <div className="v2-slider">
          <label htmlFor="water" className="v2-sr">How are you doing, from calm to going under</label>
          <input
            id="water"
            type="range"
            min={0}
            max={4}
            step={1}
            value={lvl}
            onChange={(e) => setLvl(Number(e.target.value))}
            aria-valuetext={L.label}
          />
          <ol className="v2-slider-labels" aria-hidden="true">
            {levels.map((x, i) => (
              <li key={x.label} data-on={i === lvl}>
                <button tabIndex={-1} onClick={() => setLvl(i)}>{x.label}</button>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="v2-wave-wrap" aria-hidden="true">
        <svg className="v2-buoy" viewBox="0 0 80 80" style={{ transform: `translate(-50%, ${buoyY}px) rotate(${tilt}deg)` }}>
          <circle cx="40" cy="40" r="26" fill="none" stroke="#fff" strokeWidth="14" />
          <circle cx="40" cy="40" r="26" fill="none" stroke="#ff7a59" strokeWidth="14" strokeDasharray="40.8 40.8" strokeDashoffset="20.4" />
          <circle cx="40" cy="40" r="33" fill="none" stroke="#0e1a2b" strokeWidth="2" />
          <circle cx="40" cy="40" r="19" fill="none" stroke="#0e1a2b" strokeWidth="2" />
        </svg>
        <svg className="v2-wave" viewBox="0 0 1200 140" preserveAspectRatio="none">
          <path d={wavePath(a * 0.6, f * 0.8, phase * 0.7 + 1, 1200, 140, 62)} fill="rgba(255,255,255,.22)" />
          <path d={wavePath(a, f, phase)} fill="#fbf7ef" />
        </svg>
      </div>
      <div className="v2-water-answer" aria-live="polite">
        <p className="v2-water-level">{L.label}</p>
        <h3>{L.title}</h3>
        <p>{L.body}</p>
        {L.crisis ? (
          <a href="tel:988" className="v2-btn v2-btn-coral">{L.cta}</a>
        ) : (
          <a href="#start" className="v2-btn v2-btn-blue">{L.cta}</a>
        )}
      </div>
    </div>
  );
}

const tints = ["#cfe2ff", "#ffe68a", "#d9f2a8", "#ffd0c2", "#e5dcff"];

export function TeamStrip() {
  const [st, setSt] = useState<"ALL" | "IL" | "CO">("ALL");
  const list = useMemo(() => (st === "ALL" ? team : team.filter((t) => t.states.includes(st))), [st]);
  return (
    <div>
      <div className="v2-chips" role="group" aria-label="Filter by state">
        {(["ALL", "IL", "CO"] as const).map((s) => (
          <button key={s} aria-pressed={st === s} onClick={() => setSt(s)}>
            {s === "ALL" ? `Everyone (${team.length})` : `${{ IL: "Illinois", CO: "Colorado" }[s]} (${team.filter((t) => t.states.includes(s)).length})`}
          </button>
        ))}
      </div>
      <ul className="v2-team" aria-live="polite">
        {list.map((t, i) => (
          <li key={t.name}>
            <span className="v2-mono" style={{ background: tints[i % tints.length] }} aria-hidden="true">
              {t.name.replace("Dr. ", "").split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </span>
            <strong>{t.name}</strong>
            <span className="v2-cred">{t.cred || "Therapist"}</span>
            <span className="v2-team-meta">
              {t.who.join(", ")} · Ages {t.minAge}+
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InsuranceStickers() {
  const [sel, setSel] = useState<string | null>("aetna");
  const ans = sel ? planAnswer(sel) : null;
  const p = plans.find((x) => x.id === sel);
  return (
    <div className="v2-ins">
      <ul className="v2-stickers" aria-label="Pick your insurance">
        {plans.map((x, i) => (
          <li key={x.id} style={{ ["--r" as string]: `${[-3, 2, -1, 3, -2, 1, -3, 2, -1, 2][i]}deg` }}>
            <button aria-pressed={sel === x.id} data-ok={String(x.ok)} onClick={() => setSel(x.id)}>
              {x.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="v2-ins-answer" aria-live="polite" data-ok={p ? String(p.ok) : undefined}>
        {ans && (
          <>
            <p className="v2-ins-title">{ans.title}</p>
            <p>{ans.body}</p>
          </>
        )}
      </div>
    </div>
  );
}
