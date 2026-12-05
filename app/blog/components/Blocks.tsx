import Link from "next/link";
import type { CSSProperties } from "react";
import type { Block } from "../posts/types";
import { Checklist, Picker, Quiz, Tabs } from "./Interactive";
import { Rich } from "./Rich";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return (
        <p>
          <Rich text={b.text} />
        </p>
      );
    case "h3":
      return <h3>{b.text}</h3>;
    case "ul":
    case "ol": {
      const Tag = b.type;
      return (
        <Tag>
          {b.items.map((it) => (
            <li key={it}>
              <Rich text={it} />
            </li>
          ))}
        </Tag>
      );
    }
    case "steps":
      return (
        <ol className="sb-steps">
          {b.items.map((s) => (
            <li key={s.title}>
              <b>{s.title}</b>
              <Rich text={s.text} />
            </li>
          ))}
        </ol>
      );
    case "note":
      return (
        <div className="sb-note">
          <p>
            {b.label && <b>{b.label} </b>}
            <Rich text={b.text} />
          </p>
        </div>
      );
    case "crisis":
      return (
        <aside className="sb-crisis" aria-label="If you need help now">
          <p>
            <b>If you need help now. </b>
            <Rich text={b.text} />
          </p>
        </aside>
      );
    case "stats":
      return (
        <figure className="sb-viz">
          <figcaption>
            <span className="sb-viz-title">{b.title}</span>
            {b.sub && <span className="sb-viz-sub">{b.sub}</span>}
          </figcaption>
          <div className="sb-stat-grid">
            {b.items.map((s) => (
              <div className="sb-stat" key={s.label}>
                <b>
                  {s.value}
                  {s.unit && <em>{s.unit}</em>}
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          {b.source && (
            <p className="sb-viz-src">
              <Rich text={b.source} />
            </p>
          )}
        </figure>
      );
    case "bars":
      return (
        <figure className="sb-viz">
          <figcaption>
            <span className="sb-viz-title">{b.title}</span>
            {b.sub && <span className="sb-viz-sub">{b.sub}</span>}
          </figcaption>
          <div className="sb-bars">
            {b.items.map((it) => (
              <div className="sb-bar" key={it.label}>
                <span>{it.label}</span>
                <span className="sb-track" aria-hidden="true">
                  <span className="sb-fill" style={{ "--w": `${it.value}%` } as CSSProperties} />
                </span>
                <span className="sb-num">{it.display}</span>
              </div>
            ))}
          </div>
          {b.source && (
            <p className="sb-viz-src">
              <Rich text={b.source} />
            </p>
          )}
        </figure>
      );
    case "cards":
      return (
        <div className="sb-cards">
          {b.items.map((c) => (
            <div className="sb-card" key={c.title}>
              <h4>{c.title}</h4>
              <p>
                <Rich text={c.text} />
              </p>
            </div>
          ))}
        </div>
      );
    case "compare":
      return (
        <div className="sb-compare">
          {[b.left, b.right].map((side, i) => (
            <div className={i === 0 ? "sb-vcard" : "sb-vcard sb-vcard-dark"} key={side.title}>
              <h4>{side.title}</h4>
              <ul>
                {side.items.map((it) => (
                  <li key={it}>
                    <Rich text={it} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "tabs":
      return (
        <Tabs
          id={b.id}
          items={b.items.map((t) => ({
            label: t.label,
            body: t.body.map((para) => (
              <p key={para}>
                <Rich text={para} />
              </p>
            )),
          }))}
        />
      );
    case "myth":
      return (
        <details className="sb-myth">
          <summary>
            <span className="sb-myth-title">{b.title}</span>
            <span className="sb-pf">
              <span className="sb-lbl">{b.problemLabel ?? "What people assume"}</span>
              <span>
                <Rich text={b.problem} />
              </span>
            </span>
            <span className="sb-reveal">Show what the research says</span>
          </summary>
          <div className="sb-pf">
            <span className="sb-lbl">{b.fixLabel ?? "What the research says"}</span>
            <p>
              <Rich text={b.fix} />
            </p>
          </div>
        </details>
      );
    case "quiz":
      return <Quiz title={b.title} hint={b.hint} questions={b.questions} results={b.results} />;
    case "check":
      return <Checklist {...b} />;
    case "pick":
      return <Picker title={b.title} hint={b.hint} options={b.options} />;
    case "pull":
      return (
        <blockquote className="sb-pull">
          <p>{b.quote}</p>
          <footer>{b.cite}</footer>
        </blockquote>
      );
    case "table":
      return (
        <div className="sb-tbl-wrap">
          <table className="sb-tbl">
            {b.caption && <caption>{b.caption}</caption>}
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, j) =>
                    j === 0 ? (
                      <th key={j} scope="row">
                        <Rich text={c} />
                      </th>
                    ) : (
                      <td key={j} data-label={b.head[j]}>
                        <Rich text={c} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta":
      return (
        <div className="sb-block sb-center">
          <p className="sb-big">{b.title}</p>
          <p>
            <Rich text={b.text} />
          </p>
          <Link className="sb-btn" href={b.href}>
            {b.button}
          </Link>
        </div>
      );
  }
}
