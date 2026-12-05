import type { Metadata } from "next";
import Image from "next/image";
import couplesPhoto from "@/public/images/couples/couples.jpg";
import { clinicians, insurance, practice as p, reviewer, routes } from "../brand";
import { LarkFooter, LarkHeader } from "../BrandChrome";
import { Larkspur, LarkMark } from "../Art";
import { EmbedFlag } from "../EmbedFlag";
import { larkDisplay, larkText } from "../fonts";
import s from "../lark.module.css";
import {
  answerBox, costRows, faqs, firstSession, helpWith, jsonLd, methods, quickFacts, signs, sources, toc, updated, working,
} from "./content";
import { InsuranceFinder } from "./InsuranceFinder";
import { HighlightBridge } from "./HighlightBridge";

// Version 3, "new look + AEO": version 2's brand with the full answer-first
// page from LMR's couples brief, an insurance finder, FAQ schema, a reviewer
// line and the two old duplicate pages merged in.

export const metadata: Metadata = {
  title: { absolute: "Couples Therapy & Marriage Counseling in Columbus, OH | Two Larks" },
  description: `Couples therapy and marriage counseling in Columbus and by video across Ohio. In network with ${insurance.length} plans, including Medicaid and Medicare. Free 15-minute call.`,
  alternates: { canonical: routes.aeo },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: p.name,
    title: "Couples Therapy & Marriage Counseling in Columbus, OH",
    description: `In network with ${insurance.length} insurance plans. Office on North High Street or video anywhere in Ohio.`,
    images: [{ url: couplesPhoto.src, width: couplesPhoto.width, height: couplesPhoto.height }],
  },
};

const fmt = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default function Aeo() {
  return (
    <div id="top" className={`${s.page} ${larkDisplay.variable} ${larkText.variable}`}>
      <EmbedFlag />
      <HighlightBridge />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <LarkHeader />
      <main>
        <section className={s.hero}>
          <div className={`${s.wrap} ${s.heroGrid}`}>
            <div>
              <nav aria-label="Breadcrumb" className={s.crumbs}>
                <a href="#top">Home</a> / <a href="#top">Services</a> / <span aria-current="page">Couples therapy</span>
              </nav>
              <h1 className={s.display} data-aeo="1 · H1 names the service and the city">
                Couples Therapy & Marriage Counseling in <em>Columbus, OH</em>
              </h1>
              <p className={s.lede}>Repair and reconnect, with your insurance doing its part.</p>
              <div className={s.ctaRow}>
                <a href="#book" className={s.btn}>Book a free call</a>
                <a href="#insurance" className={s.btnGhost}>Check your plan</a>
              </div>
              <p className={s.byline} data-aeo="2 · Reviewer and date">
                Clinically reviewed by <a href={`#${reviewer.id}`}>{reviewer.name}, {reviewer.creds}</a> · Updated <time dateTime={updated}>{fmt(updated)}</time>
              </p>
            </div>
            <div className={s.arch}>
              <Image src={couplesPhoto} alt="Two partners reaching for each other's hands in tall grass" priority sizes="(max-width: 860px) 90vw, 440px" />
              <Larkspur className={s.archArt} />
              <span className={s.badge}>
                <b>{insurance.length}</b> insurance plans accepted
              </span>
            </div>
          </div>
        </section>

        <div className={`${s.wrap} ${s.answerRow}`}>
          <div>
            <p id="answer" className={s.answer} data-aeo="3 · Answer box AI tools can quote">
              {answerBox}
            </p>
            <dl className={s.facts}>
              {quickFacts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <nav aria-label="On this page" className={s.toc}>
            <p>On this page</p>
            <ol>
              {toc.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ol>
          </nav>
        </div>

        <article className={s.article}>
          <section id="what" className={s.block}>
            <div className={`${s.wrap} ${s.narrow}`}>
              <h2 className={s.h2}>What is couples therapy?</h2>
              <p className={s.first} data-aeo="4 · Direct answer under each question heading">
                Couples therapy is talk therapy for two partners together, led by a licensed therapist trained to work with the relationship as the client. At Two Larks in Columbus, it&apos;s the same thing as marriage counseling; you don&apos;t have to be married to come.
              </p>
              <p>
                Sessions focus on the pattern between you. You&apos;ll learn to notice when a conversation is about to go sideways, what each of you needs in that moment, and how to repair when it goes wrong anyway.
              </p>
            </div>
          </section>

          <section id="signs" className={`${s.block} ${s.sand}`}>
            <div className={`${s.wrap} ${s.narrow}`}>
              <h2 className={s.h2}>What are the signs you need couples therapy?</h2>
              <p className={s.first}>The clearest sign is a problem you keep circling without getting anywhere. You might be in the right place if:</p>
              <ul className={s.checks}>
                {signs.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </section>

          <section id="help" className={s.block}>
            <div className={s.wrap}>
              <h2 className={s.h2}>What we help couples with</h2>
              <p className={`${s.first} ${s.narrowP}`}>Our couples therapists see most of what comes up between partners, from everyday friction to the aftermath of an affair.</p>
              <div className={s.cards}>
                {helpWith.map(([t, d]) => (
                  <div key={t} className={s.card}>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="how" className={`${s.block} ${s.plum}`}>
            <div className={s.wrap}>
              <h2 className={s.h2}>How does couples therapy work?</h2>
              <p className={`${s.first} ${s.narrowP}`}>
                You meet together with one therapist, usually weekly at first, and work on the cycle that keeps tripping you up. Two Larks therapists draw on three tested approaches.
              </p>
              <div className={s.methods}>
                {methods.map(([t, d]) => (
                  <div key={t}>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="first" className={s.block}>
            <div className={`${s.wrap} ${s.split}`}>
              <div>
                <h2 className={s.h2}>What happens in the first couples therapy session?</h2>
                <p className={s.first}>
                  The first session is mostly listening. Your therapist wants to hear from both of you, learn the history of the pattern, and agree on what you&apos;re working toward, with no one put on trial.
                </p>
                <p>
                  Some therapists also schedule one short individual session with each partner in the first month. That gives each of you room to share things that are hard to say with the other person sitting there. If one of you would benefit from your own therapist too, we can set that up in-house.
                </p>
              </div>
              <ol className={s.steps}>
                {firstSession.map((t, i) => (
                  <li key={t}>
                    <span>{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="repair" className={`${s.block} ${s.sand}`}>
            <div className={`${s.wrap} ${s.narrow}`}>
              <h2 className={s.h2}>Repair without forced reconciliation</h2>
              <p className={s.first}>
                Our job is to help you understand what happened and what you each want, then support the choice you make. For most couples that means staying and rebuilding.
              </p>
              <p>
                For some, it means separating with less damage, especially when kids are involved. Either way, you&apos;ll leave knowing more about yourself and how you love.
              </p>
            </div>
          </section>

          <section id="work" className={s.block}>
            <div className={`${s.wrap} ${s.narrow}`}>
              <h2 className={s.h2}>Does couples therapy work?</h2>
              <p className={s.first}>
                For most couples, yes, when both partners show up and practice between sessions, and especially when they start before a pattern has hardened over years. Research from the <a href={sources[0][1]} className={s.textLink}>Gottman Institute</a> and studies of Emotionally Focused Therapy both point to lasting gains for couples who stick with it.
              </p>
              <p>Signs it&apos;s working, usually within the first two months:</p>
              <ul className={s.checks}>
                {working.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </section>

          <section id="insurance" className={`${s.block} ${s.plum}`}>
            <div className={s.wrap}>
              <h2 className={s.h2}>Does insurance cover couples therapy?</h2>
              <div className={s.split}>
                <div>
                  <p className={s.first} data-aeo="5 · Insurance answer plus every plan as text">
                    Often, yes. Most plans cover couples sessions when they help treat one partner&apos;s diagnosed condition, like depression, anxiety or trauma, and we bill them as family psychotherapy (CPT 90847). Two Larks is in network with {insurance.length} plans, including Ohio Medicaid and Medicare, and we verify your benefits before your first visit.
                  </p>
                  <table className={s.cost}>
                    <caption>What couples therapy costs at Two Larks</caption>
                    <tbody>
                      {costRows.map(([k, v]) => (
                        <tr key={k}>
                          <th scope="row">{k}</th>
                          <td>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className={s.small}>
                    Self-pay clients get a Good Faith Estimate before the first session, as the No Surprises Act requires.
                  </p>
                </div>
                <InsuranceFinder />
              </div>
            </div>
          </section>

          <section id="team" className={s.block}>
            <div className={s.wrap}>
              <h2 className={s.h2}>Who you&apos;ll see</h2>
              <p className={`${s.first} ${s.narrowP}`}>Three licensed couples therapists, all in network with the plans above and all taking new couples this month.</p>
              <div className={s.team}>
                {clinicians.map((c) => (
                  <div key={c.id} id={c.id} className={s.person}>
                    <span className={s.avatar} style={{ background: c.hue }} aria-hidden="true">
                      <LarkMark size={34} color="#faf5ee" />
                    </span>
                    <h3>{c.name}, {c.creds}</h3>
                    <p className={s.role}>{c.role}</p>
                    <p>{c.bio}</p>
                    <p className={s.small}>{c.methods}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="office" className={`${s.block} ${s.sand}`}>
            <div className={`${s.wrap} ${s.split}`}>
              <div>
                <h2 className={s.h2}>Couples counseling near you: our Columbus office</h2>
                <p className={s.first} data-aeo="6 · Local details for map and near-me searches">
                  Our office is at {p.street} in the Short North, with free parking behind the building and an elevator to the second floor. Couples also come from {p.nearby.slice(0, -1).join(", ")} and {p.nearby.at(-1)}.
                </p>
                <dl className={s.visit}>
                  <div><dt>Address</dt><dd>{p.street}, {p.city}, {p.region} {p.postal}</dd></div>
                  <div><dt>Hours</dt><dd>{p.hours}</dd></div>
                  <div><dt>Phone</dt><dd><a href={p.phoneHref}>{p.phone}</a></dd></div>
                  <div><dt>Video</dt><dd>Anywhere in Ohio, same insurance coverage</dd></div>
                </dl>
              </div>
              <div className={s.map} role="img" aria-label="Map placeholder showing the office on North High Street">
                <svg viewBox="0 0 400 300" aria-hidden="true">
                  <rect width="400" height="300" fill="#efe3d3" />
                  <path d="M0 210 C120 180 220 240 400 190" stroke="#c9b6a0" strokeWidth="18" fill="none" />
                  <path d="M190 0 L210 300" stroke="#fff" strokeWidth="14" />
                  <path d="M0 90 L400 120" stroke="#fff" strokeWidth="9" />
                  <path d="M0 250 L400 270" stroke="#fff" strokeWidth="9" />
                  <path d="M60 0 L90 300 M320 0 L300 300" stroke="#fff" strokeWidth="6" />
                  <text x="218" y="40" fontSize="12" fill="#7a6a5c">N High St</text>
                  <g transform="translate(204 140)">
                    <path d="M0 0 C-16 -18 -16 -36 0 -36 C16 -36 16 -18 0 0z" fill="#b8573a" />
                    <circle cx="0" cy="-24" r="5" fill="#faf5ee" />
                  </g>
                </svg>
              </div>
            </div>
          </section>

          <section id="faq" className={s.block}>
            <div className={`${s.wrap} ${s.narrow}`}>
              <h2 className={s.h2} data-aeo="7 · FAQ with FAQPage schema">Couples therapy FAQ</h2>
              {faqs.map((f, i) => (
                <details key={f.q} className={s.faq} open={i < 2}>
                  <summary><h3>{f.q}</h3></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={s.block}>
            <div className={`${s.wrap} ${s.narrow}`}>
              <aside className={s.review} data-aeo="8 · Reviewer, license and sources">
                <span className={s.avatar} style={{ background: reviewer.hue }} aria-hidden="true">
                  <LarkMark size={30} color="#faf5ee" />
                </span>
                <div>
                  <p className={s.reviewHead}>
                    Clinically reviewed by {reviewer.name}, {reviewer.creds}, {reviewer.role.toLowerCase()} at Two Larks. Ohio license number shown on a real page; this one is a sample. Last reviewed {fmt(updated)}.
                  </p>
                  <p className={s.small}>Sources</p>
                  <ul className={s.sources}>
                    {sources.map(([t, u]) => (
                      <li key={u}><a href={u} rel="noopener">{t}</a></li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </section>
        </article>

        <section id="book" className={s.ctaBand}>
          <div className={s.wrap}>
            <h2 className={s.display}>Ready when <em>you both</em> are</h2>
            <p>A free 15-minute call to check your insurance and match you with a therapist.</p>
            <a href={p.phoneHref} className={s.btnLight}>Call {p.phone}</a>
          </div>
        </section>
      </main>
      <LarkFooter />
    </div>
  );
}
