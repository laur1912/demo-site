"use client";

import { useId, useState } from "react";
import { insurance } from "../brand";
import s from "../lark.module.css";

const kinds = ["All", "Commercial", "Medicaid", "Medicare", "Military & EAP"] as const;

// Every plan is in the HTML on first load (good for crawlers and AI tools);
// the search and filter only hide rows for people browsing.
export function InsuranceFinder() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<(typeof kinds)[number]>("All");
  const id = useId();
  const needle = q.trim().toLowerCase();
  const shown = insurance.filter((i) => (kind === "All" || i.kind === kind) && (!needle || i.name.toLowerCase().includes(needle)));

  return (
    <div className={s.finder}>
      <div className={s.finderTools}>
        <label htmlFor={id} className={s.srOnly}>Search for your plan</label>
        <input id={id} type="search" placeholder="Search your plan, e.g. CareSource" value={q} onChange={(e) => setQ(e.target.value)} className={s.search} />
        <div className={s.chips} role="group" aria-label="Plan type">
          {kinds.map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={s.chip}>
              {k}
            </button>
          ))}
        </div>
      </div>
      <ul className={s.planList}>
        {insurance.map((i) => (
          <li key={i.name} hidden={!shown.includes(i)}>
            <span>{i.name}</span>
            <small>{i.kind}</small>
          </li>
        ))}
      </ul>
      <p className={s.finderNote} aria-live="polite">
        {shown.length === 0
          ? "Don't see your plan? Call us. We may still be able to bill it out of network or offer our self-pay rate."
          : `${shown.length} of ${insurance.length} plans shown.`}
      </p>
    </div>
  );
}
