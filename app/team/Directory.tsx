"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { basePath, clinicians, filterGroups, labelFor, presets, type Clinician, type FilterKey } from "./data";
import { Portrait } from "./Portrait";

type Selected = Record<FilterKey, string[]>;
const empty = (): Selected => ({ focus: [], clients: [], where: [], insurance: [], when: [] });
const keys = filterGroups.map((g) => g.key);

const matches = (c: Clinician, sel: Selected, q: string) => {
  for (const k of keys) {
    const picked = sel[k];
    if (picked.length && !picked.some((id) => c[k].includes(id))) return false;
  }
  if (q) {
    const hay = [c.name, c.credentials, c.role, ...c.approaches, ...c.languages, ...c.focus.map((f) => labelFor("focus", f))]
      .join(" ")
      .toLowerCase();
    if (!hay.includes(q.toLowerCase())) return false;
  }
  return true;
};

export function Directory() {
  const [sel, setSel] = useState<Selected>(empty);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false); // mobile filter panel
  const resultsRef = useRef<HTMLDivElement>(null);
  const ready = useRef(false);

  // Read filters from the URL once, so a filtered view can be shared or bookmarked.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const next = empty();
    for (const k of keys) next[k] = (p.get(k) ?? "").split(",").filter(Boolean);
    setSel(next);
    setQ(p.get("q") ?? "");
    ready.current = true;
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const p = new URLSearchParams();
    for (const k of keys) if (sel[k].length) p.set(k, sel[k].join(","));
    if (q) p.set("q", q);
    const qs = p.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [sel, q]);

  const list = useMemo(
    () =>
      clinicians
        .filter((c) => matches(c, sel, q))
        .sort((a, b) => (a.accepting === b.accepting ? 0 : a.accepting === "yes" ? -1 : 1)),
    [sel, q],
  );

  const active = keys.flatMap((k) => sel[k].map((id) => ({ k, id })));
  const toggle = (k: FilterKey, id: string) =>
    setSel((s) => ({ ...s, [k]: s[k].includes(id) ? s[k].filter((x) => x !== id) : [...s[k], id] }));
  const clear = () => {
    setSel(empty());
    setQ("");
  };
  const applyPreset = (set: Partial<Selected>) => {
    setSel({ ...empty(), ...set });
    setQ("");
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="fc-presets" aria-label="Quick starts">
        <p className="fc-presets-label">Not sure where to start? Pick the one that sounds closest.</p>
        <div className="fc-preset-row">
          {presets.map((p) => (
            <button key={p.label} type="button" className="fc-preset" onClick={() => applyPreset(p.set)}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="fc-dir" id="directory" ref={resultsRef}>
        <aside className={`fc-filters${open ? " is-open" : ""}`} aria-label="Filter therapists">
          <div className="fc-filters-head">
            <h2>Filter therapists</h2>
            <button type="button" className="fc-link" onClick={clear} disabled={!active.length && !q}>
              Clear all
            </button>
          </div>
          <label className="fc-search">
            <span>Search by name, method or language</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. EMDR, Spanish, Priya" />
          </label>
          {filterGroups.map((g) => (
            <fieldset key={g.key} className="fc-group">
              <legend>{g.label}</legend>
              {g.options.map((o) => {
                const count = clinicians.filter((c) => matches(c, { ...sel, [g.key]: [o.id] }, q)).length;
                return (
                  <label key={o.id} className={`fc-check${count === 0 && !sel[g.key].includes(o.id) ? " is-zero" : ""}`}>
                    <input type="checkbox" checked={sel[g.key].includes(o.id)} onChange={() => toggle(g.key, o.id)} />
                    <span>{o.label}</span>
                    <small aria-label={`${count} therapists`}>{count}</small>
                  </label>
                );
              })}
            </fieldset>
          ))}
          <button type="button" className="fc-btn fc-filters-done" onClick={() => setOpen(false)}>
            Show {list.length} {list.length === 1 ? "therapist" : "therapists"}
          </button>
        </aside>

        <section className="fc-results" aria-label="Therapists">
          <div className="fc-results-bar">
            <p aria-live="polite" className="fc-count">
              <b>{list.length}</b> of {clinicians.length} therapists
            </p>
            <button type="button" className="fc-btn-ghost fc-filters-toggle" onClick={() => setOpen(true)} aria-expanded={open}>
              Filters{active.length ? ` (${active.length})` : ""}
            </button>
          </div>
          {active.length > 0 && (
            <div className="fc-active">
              <span>Filtering by:</span>
              {active.map(({ k, id }) => (
                <button key={`${k}-${id}`} type="button" className="fc-chip" onClick={() => toggle(k, id)}>
                  {labelFor(k, id)} <span aria-hidden="true">×</span>
                  <span className="fc-sr"> (remove)</span>
                </button>
              ))}
            </div>
          )}

          {list.length === 0 ? (
            <div className="fc-empty">
              <h3>No one matches every filter</h3>
              <p>
                Try removing one, or call us. Our intake coordinator knows who has openings this week and keeps a waitlist
                for each therapist.
              </p>
              <button type="button" className="fc-btn" onClick={clear}>
                Clear filters
              </button>
            </div>
          ) : (
            <ul className="fc-grid">
              {list.map((c) => (
                <li key={c.slug}>
                  <Card c={c} highlight={sel.focus} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

function Card({ c, highlight }: { c: Clinician; highlight: string[] }) {
  const focus = [...c.focus].sort((a, b) => Number(highlight.includes(b)) - Number(highlight.includes(a)));
  const where = c.where.map((w) => (w === "virtual" ? "Video" : labelFor("where", w).replace("In person, ", "")));
  return (
    <article className="fc-card">
      <Link href={`${basePath}/${c.slug}`} className="fc-card-photo" tabIndex={-1} aria-hidden="true">
        <Portrait c={c} alt="" sizes="(max-width: 600px) 92vw, 300px" />
        <span className={`fc-badge ${c.accepting === "yes" ? "is-open" : "is-wait"}`}>
          {c.accepting === "yes" ? "Taking new clients" : "Waitlist"}
        </span>
      </Link>
      <div className="fc-card-body">
        <h3>
          <Link href={`${basePath}/${c.slug}`}>{c.name}</Link>
        </h3>
        <p className="fc-cred">
          {c.credentials} <span>· {c.pronouns}</span>
        </p>
        <p className="fc-role">{c.role}</p>
        <ul className="fc-tags" aria-label="Focus areas">
          {focus.slice(0, 3).map((f) => (
            <li key={f} className={highlight.includes(f) ? "is-hit" : undefined}>
              {labelFor("focus", f)}
            </li>
          ))}
        </ul>
        <dl className="fc-meta">
          <div>
            <dt>Sees clients</dt>
            <dd>{where.join(" · ")}</dd>
          </div>
          <div>
            <dt>Pays with</dt>
            <dd>{c.insurance.map((i) => labelFor("insurance", i).replace("Private pay or superbill", "Private pay")).join(", ")}</dd>
          </div>
          {c.languages.length > 1 && (
            <div>
              <dt>Languages</dt>
              <dd>{c.languages.join(", ")}</dd>
            </div>
          )}
        </dl>
        <Link href={`${basePath}/${c.slug}`} className="fc-card-cta">
          Read {c.first}&apos;s bio <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
