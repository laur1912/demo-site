import type { Metadata } from "next";
import type { ReactNode } from "react";
import { practice, nav, pillars, audiences, concerns, promise, steps, privatePay, quickAnswers, faqs, surface, team, jsonLd, base } from "../content";
import { tideDisplay, tideSans } from "../fonts";
import { DemoSwitch } from "../DemoSwitch";
import { Effects, WordCycle, Tide, FitBuilder, ReviewRotator } from "./Interactive";
import "./v2.css";

const title = "Annapolis Counseling Center | Therapy in Annapolis, MD and Online";
const description =
  "Private-pay therapy for individuals, couples, teens, and children in Annapolis, MD and online across Maryland. Ten licensed therapists, evening hours, and help finding the right fit.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: { title, description, type: "website" },
};

const icons: Record<string, ReactNode> = {
  individuals: <circle cx="24" cy="16" r="7" />,
  couples: (
    <>
      <circle cx="17" cy="17" r="6" />
      <circle cx="31" cy="17" r="6" />
    </>
  ),
  teens: (
    <>
      <circle cx="24" cy="15" r="6" />
      <path d="M14 9l10-5 10 5" />
    </>
  ),
  children: (
    <>
      <circle cx="24" cy="19" r="5" />
      <path d="M12 40c2-8 7-11 12-11s10 3 12 11" />
    </>
  ),
};

function Icon({ k }: { k: string }) {
  return (
    <svg viewBox="0 0 48 48" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      {icons[k]}
      {k !== "children" && <path d="M10 42c2-9 8-13 14-13s12 4 14 13" />}
    </svg>
  );
}

const tickerItems = [...surface, "Sleep that won't come", "Feeling stuck", "A big life change", "Too many what-ifs"];

export default function AnnapolisV2() {
  return (
    <div className={`tide ${tideDisplay.variable} ${tideSans.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(`${base}/v2`, description)) }} />
      <Effects />
      <a className="skip" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true"><span /></div>

      <header className="top">
        <div className="wrap top-in">
          <a href="#main" className="logo" aria-label={`${practice.name}, home`}>
            <span className="logo-badge">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={practice.logo} alt="" width={44} height={44} />
            </span>
            <span className="logo-text">Annapolis Counseling Center</span>
          </a>
          <nav aria-label="Main">
            <ul>
              {nav.map((n) => (
                <li key={n.label}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="pill pill-sun" href="#fit">
            Get started <span aria-hidden="true">:)</span>
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-h">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <p className="hero-kicker">
                <WordCycle words={practice.pillars} />
                <span className="sep" aria-hidden="true">/</span> Annapolis, MD and online
              </p>
              <h1 id="hero-h">
                Therapy for whatever you&apos;ve been <em>carrying.</em>
              </h1>
              <p className="hero-lead" data-speakable>
                Annapolis Counseling Center is a private-pay practice with ten licensed therapists for individuals, couples, teens, and children. Meet in our
                Annapolis office or online anywhere in Maryland.
              </p>
              <div className="hero-actions">
                <a className="pill pill-sun pill-lg" href="#fit">Find my therapist</a>
                <a className="pill pill-line pill-lg" href={`tel:${practice.tel}`}>Call {practice.phone}</a>
              </div>
            </div>
            <div className="orbits" aria-hidden="true">
              <div className="orb orb-sky" />
              <div className="orb orb-sun" />
              <div className="orb orb-video">
                <video src={practice.heroVideo} autoPlay muted loop playsInline preload="metadata" />
              </div>
              <div className="orb orb-ring" />
              <span className="sticker s1">Evenings until 8</span>
              <span className="sticker s2">10 therapists</span>
              <span className="sticker s3">Online across MD</span>
            </div>
          </div>
          <a className="scroll-cue" href="#ticker" aria-label="Scroll to the next section">
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        {/* TICKER */}
        <div className="ticker" id="ticker" aria-label="Things people tell us when they first call">
          <ul className="ticker-track">
            {[0, 1].map((k) =>
              tickerItems.map((t) => (
                <li key={`${k}-${t}`} aria-hidden={k === 1 ? true : undefined}>
                  {t}
                  <span className="star" aria-hidden="true">✳</span>
                </li>
              )),
            )}
          </ul>
        </div>

        {/* INTRO */}
        <section className="intro" aria-labelledby="intro-h">
          <div className="wrap intro-in">
            <h2 id="intro-h" data-reveal>
              It stinks if you&apos;re reading this. <span>The good news: you found a team that takes it seriously, even if we don&apos;t take ourselves too seriously.</span>
            </h2>
            <div className="intro-side" data-reveal>
              <p>
                If life were going well, you probably wouldn&apos;t be looking up therapists. Whether you&apos;re in the middle of a crisis or things just feel
                heavier than they used to, it&apos;s worth talking about.
              </p>
              <p className="crisis-note">
                In crisis right now? Call or text <a href="tel:988">988</a> any time, or call 911 in an emergency.
              </p>
            </div>
          </div>
        </section>

        {/* TIDE */}
        <section className="tide-sec" aria-labelledby="tide-h">
          <div className="wrap">
            <div className="tide-head">
              <h2 id="tide-h" data-reveal>
                We don&apos;t stop at the waves. <em>We look at what&apos;s stirring them.</em>
              </h2>
              <p data-reveal>
                We&apos;ll help with what feels hard right now and stay curious about what&apos;s underneath, so the change lasts longer than the week.
              </p>
            </div>
            <Tide />
          </div>
        </section>

        {/* PILLARS */}
        <section className="blocks" aria-labelledby="blocks-h">
          <div className="wrap">
            <h2 id="blocks-h" className="visually-hidden">What therapy can help make room for</h2>
            <p className="eyebrow" aria-hidden="true">What therapy can help make room for</p>
            <ul className="block-grid">
              {pillars.map((p, i) => (
                <li key={p.word} className={`block b${i + 1}`} data-reveal>
                  <h3>{p.word}.</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* WHO */}
        <section className="who" id="help" aria-labelledby="who-h">
          <div className="wrap">
            <div className="head-row">
              <h2 id="who-h">Who we help</h2>
              <p>From little ones to long-married couples, our team has someone who fits.</p>
            </div>
            <ul className="who-grid">
              {audiences.map((a) => (
                <li key={a.key} className="who-card" data-reveal>
                  <span className="who-icon"><Icon k={a.key} /></span>
                  <h3>{a.label}</h3>
                  <p>{a.title}.</p>
                  <a href={practice.links.services} className="arrow-link">
                    {a.cta} <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="concern-strip" data-reveal>
              <h3>What we help with most</h3>
              <ul>
                {concerns.map((c) => (
                  <li key={c.name}>
                    <a href={practice.links.services}>{c.name}</a>
                  </li>
                ))}
                <li><a href={practice.links.services}>EMDR therapy</a></li>
              </ul>
              <p>Don&apos;t see it here? Ask us, and we&apos;ll let you know if we&apos;re a good fit.</p>
            </div>
          </div>
        </section>

        {/* FIT BUILDER */}
        <section className="fit" id="fit" aria-labelledby="fit-h">
          <div className="wrap fit-in">
            <div className="fit-copy">
              <p className="eyebrow light">Get matched</p>
              <h2 id="fit-h">Not sure who to see? Start here.</h2>
              <p>
                Answer three quick questions and we&apos;ll turn them into a note for our intake team. They&apos;ll match you with the therapist whose training
                and style fit.
              </p>
              <ol className="mini-steps">
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <span>{i + 1}</span>
                    <div>
                      <strong>{s.title}</strong> {s.body}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <FitBuilder email={practice.email} tel={practice.tel} phone={practice.phone} />
          </div>
        </section>

        {/* TEAM */}
        <section className="team" id="team" aria-labelledby="team-h">
          <div className="wrap">
            <div className="head-row">
              <h2 id="team-h">Meet the people you&apos;d be talking to</h2>
              <a className="pill pill-ink" href={practice.links.team}>See full bios</a>
            </div>
            <ul className="team-grid">
              {team.map((t, i) => (
                <li key={t.name} className="member" data-reveal style={{ transitionDelay: `${(i % 5) * 60}ms` }}>
                  <div className="member-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.photo} alt={`${t.name}, ${t.creds}`} loading="lazy" decoding="async" />
                    <p className="member-line">{t.line}</p>
                  </div>
                  <h3>
                    <a href={practice.links.team}>{t.name}</a>
                  </h3>
                  <p className="member-creds">{t.creds}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PROMISE + REVIEWS */}
        <section className="promise" aria-labelledby="promise-h">
          <div className="wrap promise-in">
            <div>
              <h2 id="promise-h">
                You&apos;ll feel like we&apos;re <em>all in</em> for you.
              </h2>
              <ul className="promise-list">
                {promise.map((p) => (
                  <li key={p.title} data-reveal>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <ReviewRotator reviewsHref={practice.links.reviews} />
          </div>
        </section>

        {/* PRIVATE PAY */}
        <section className="pay" aria-labelledby="pay-h">
          <div className="wrap pay-in">
            <div>
              <h2 id="pay-h">Why private pay?</h2>
              <p className="pay-lead">Your care is shaped by what you need, not by what an insurance plan will approve.</p>
              <p>
                We don&apos;t bill insurance directly. If your plan has out-of-network benefits, we can give you the paperwork to submit for reimbursement, and
                we&apos;re happy to walk you through it.
              </p>
            </div>
            <div className="receipt" data-reveal>
              <p className="receipt-h">What you get</p>
              <ul>
                {privatePay.map((p) => (
                  <li key={p}>
                    <span>{p}</span>
                    <span className="tick" aria-hidden="true">✓</span>
                  </li>
                ))}
              </ul>
              <p className="receipt-foot">Annapolis Counseling Center · {practice.phone}</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="head-row">
              <h2 id="faq-h">Asked and answered</h2>
              <p>Straight answers to the questions people ask us most.</p>
            </div>
            <dl className="qa-grid">
              {quickAnswers.map((q, i) => (
                <div key={q.q} className={`qa c${i + 1}`} data-reveal>
                  <dt>{q.q}</dt>
                  <dd data-speakable>{q.a}</dd>
                </div>
              ))}
            </dl>
            <div className="faq-list">
              {faqs
                .filter((f) => !quickAnswers.some((q) => q.q === f.q))
                .map((f) => (
                  <details key={f.q}>
                    <summary>
                      <h3>{f.q}</h3>
                      <span className="chev" aria-hidden="true" />
                    </summary>
                    <p data-speakable>{f.a}</p>
                  </details>
                ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="sunset" aria-labelledby="sunset-h">
          <div className="sunset-sun" aria-hidden="true" />
          <svg className="sunset-waves" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 80 C 240 30 480 130 720 80 C 960 30 1200 130 1440 80 L1440 200 L0 200 Z" />
            <path d="M0 120 C 260 80 500 160 760 120 C 1020 80 1240 160 1440 120 L1440 200 L0 200 Z" />
          </svg>
          <div className="wrap sunset-in">
            <h2 id="sunset-h">Small steps can make a big difference.</h2>
            <p>No pressure. Reach out with your questions, or let us match you with a therapist.</p>
            <div className="hero-actions center">
              <a className="pill pill-sun pill-lg" href={practice.links.start}>Get started</a>
              <a className="pill pill-line pill-lg" href={`mailto:${practice.email}`}>Email us</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-grid">
          <div>
            <p className="foot-big">Heal. Grow. Connect. Thrive.</p>
          </div>
          <div>
            <h2>Visit</h2>
            <address>
              {practice.street}
              <br />
              {practice.city}, {practice.region} {practice.zip}
            </address>
          </div>
          <div>
            <h2>Talk to us</h2>
            <p>
              <a href={`tel:${practice.tel}`}>{practice.phone}</a>
              <br />
              <a href={`mailto:${practice.email}`}>{practice.email}</a>
            </p>
          </div>
          <div>
            <h2>Hours</h2>
            {practice.hours.map((h) => (
              <p key={h.days}>
                {h.days}
                <br />
                <span className="dim">{h.time}</span>
              </p>
            ))}
          </div>
        </div>
        <div className="wrap foot-base">
          <p>If you&apos;re in crisis, call or text 988, or call 911 in an emergency.</p>
          <p>
            <a href={practice.links.facebook}>Facebook</a> · <a href={practice.links.instagram}>Instagram</a> · © {practice.name} · Designed by LMR Digital
            Marketing
          </p>
        </div>
      </footer>
      <DemoSwitch current={2} />
    </div>
  );
}
