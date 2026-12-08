import type { Metadata } from "next";
import { practice, nav, pillars, concerns, promise, reviews, steps, privatePay, quickAnswers, faqs, jsonLd, base } from "../content";
import { accSerif, accSans } from "../fonts";
import { DemoSwitch } from "../DemoSwitch";
import { PageEffects, CheckIn, Surface, AudienceTabs, TeamCarousel } from "./Interactive";
import "./v1.css";

const title = "Annapolis Counseling Center | Therapy in Annapolis, MD and Online";
const description =
  "Private-pay counseling for individuals, couples, teens, and children, in person in Annapolis, MD or online across Maryland. Anxiety, depression, trauma, EMDR, relationships, and life transitions.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: { title, description, type: "website" },
};

const Dot = () => <span className="dot" aria-hidden="true">.</span>;

function Waves({ className = "" }: { className?: string }) {
  return (
    <svg className={`waves ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path className="w1" d="M0 70 C 240 20 480 110 720 64 C 960 18 1200 104 1440 56 L1440 120 L0 120 Z" />
      <path className="w2" d="M0 88 C 260 50 470 120 760 84 C 1040 50 1220 116 1440 80 L1440 120 L0 120 Z" />
    </svg>
  );
}

export default function AnnapolisV1() {
  return (
    <div className={`acc ${accSerif.variable} ${accSans.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(`${base}/v1`, description)) }} />
      <PageEffects />
      <a className="skip" href="#main">Skip to content</a>

      <div className="utility">
        <div className="wrap">
          <a href={`tel:${practice.tel}`}>{practice.phone}</a>
          <a href={`mailto:${practice.email}`}>{practice.email}</a>
          <span className="utility-hours">Open weekdays 8 a.m. to 8 p.m.</span>
          <span className="utility-crisis">In crisis? Call or text <a href="tel:988">988</a></span>
        </div>
      </div>

      <header className="header">
        <div className="wrap header-in">
          <a href="#main" className="brand" aria-label={`${practice.name}, home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={practice.logo} alt="" width={56} height={56} />
            <span>
              Annapolis<br />Counseling Center
            </span>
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
          <a className="btn btn-gold" href={practice.links.start}>
            Get started
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-h">
          <div className="hero-sun" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Therapy in Annapolis, MD and online across Maryland</p>
              <h1 id="hero-h">
                <span className="tagline">
                  {practice.pillars.map((p, i) => (
                    <span key={p} className="tag-word" style={{ animationDelay: `${i * 140}ms` }}>
                      {p}
                      <Dot />
                    </span>
                  ))}
                </span>
                <span className="hero-sub">Mental wellness is part of overall wellness.</span>
              </h1>
              <p className="lead" data-speakable>
                Personalized, private-pay counseling for individuals, couples, teens, and children, from a team that&apos;s all in for you.
              </p>
              <div className="actions">
                <a className="btn btn-navy" href={practice.links.start}>
                  Get started
                </a>
                <a className="btn btn-ghost" href="#team">
                  Meet our therapists
                </a>
              </div>
              <ul className="hero-facts" aria-label="At a glance">
                <li><strong>10</strong> licensed therapists</li>
                <li><strong>Evenings</strong> until 8 p.m.</li>
                <li><strong>In person</strong> or online</li>
              </ul>
            </div>
            <div className="hero-media">
              <div className="arch">
                <video src={practice.heroVideo} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
              </div>
              <div className="fit-card">
                <p className="fit-q">Not sure who to see?</p>
                <p>We&apos;ll help you find the right fit, in person in Annapolis or online across Maryland.</p>
                <a href={practice.links.start} className="text-link">Help me find a fit</a>
              </div>
            </div>
          </div>
          <Waves />
        </section>

        {/* QUICK ANSWERS */}
        <section className="answers" aria-labelledby="answers-h">
          <div className="wrap">
            <h2 id="answers-h" className="kicker">Quick answers</h2>
            <dl className="answer-grid">
              {quickAnswers.map((a) => (
                <div key={a.q} className="answer" data-reveal>
                  <dt>{a.q}</dt>
                  <dd data-speakable>{a.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* IT STINKS */}
        <section className="stinks" aria-labelledby="stinks-h">
          <div className="wrap split">
            <div className="split-copy" data-reveal>
              <h2 id="stinks-h">It stinks if you&apos;re reading this.</h2>
              <p>
                If life were going well, you probably wouldn&apos;t be looking up therapists. We get it. The good news is you&apos;ve landed with a team that takes
                what you&apos;re going through seriously, even if we don&apos;t take ourselves too seriously.
              </p>
              <p>
                Whether you&apos;re in the middle of a crisis or things just feel heavier than they used to, we&apos;re here to help. It doesn&apos;t have to be a
                crisis to be worth talking about.
              </p>
              <p className="pull">Small steps can make a big difference.</p>
            </div>
            <CheckIn startHref={practice.links.start} />
          </div>
        </section>

        {/* WAVES */}
        <section className="deep" aria-labelledby="deep-h">
          <div className="wrap split split-wide">
            <div className="split-copy" data-reveal>
              <h2 id="deep-h">
                We don&apos;t stop at the waves. We look at what&apos;s stirring them.
              </h2>
              <p>
                We&apos;ll help with what feels hard right now, and we&apos;ll stay curious about what&apos;s underneath it. That way therapy does more than get you
                through the week. It helps you build change that lasts.
              </p>
              <p>
                With a team that brings a wide range of specialties and approaches, we can connect you with someone who fits what you need, all under one roof.
              </p>
              <a className="btn btn-gold" href="#team">
                Find your therapist
              </a>
            </div>
            <Surface />
          </div>
        </section>

        {/* PILLARS */}
        <section className="pillars" aria-labelledby="pillars-h">
          <div className="wrap">
            <h2 id="pillars-h">What therapy can help make room for</h2>
            <ol className="pillar-row">
              {pillars.map((p) => (
                <li key={p.word} data-reveal>
                  <h3>
                    {p.word}
                    <Dot />
                  </h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WHO WE HELP */}
        <section className="who" id="help" aria-labelledby="who-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="who-h">Who we help</h2>
              <p>From little ones to long-married couples, our team has someone who fits. In person at our Annapolis office or online anywhere in Maryland.</p>
            </div>
            <AudienceTabs servicesHref={practice.links.services} />
          </div>
        </section>

        {/* WHAT WE HELP WITH */}
        <section className="concerns" aria-labelledby="concerns-h">
          <div className="wrap concerns-grid">
            <div>
              <div className="section-head left">
                <h2 id="concerns-h">What we help with</h2>
                <p>You don&apos;t need to know exactly what to call it. These are some of the things we help with most often.</p>
              </div>
              <div className="accordion">
                {concerns.map((c, i) => (
                  <details key={c.name} open={i === 0}>
                    <summary>
                      <h3>{c.name}</h3>
                      <span className="plus" aria-hidden="true" />
                    </summary>
                    <p>{c.body}</p>
                    <a className="text-link" href={practice.links.services}>
                      {c.name} therapy
                    </a>
                  </details>
                ))}
              </div>
              <p className="small">
                Don&apos;t see what you&apos;re looking for? <a href={practice.links.start}>Ask us</a>, and we&apos;ll let you know if we&apos;re a good fit.
              </p>
            </div>
            <aside className="emdr" data-reveal aria-labelledby="emdr-h">
              <p className="kicker light">Featured approach</p>
              <h3 id="emdr-h">EMDR therapy</h3>
              <p data-speakable>
                Eye Movement Desensitization and Reprocessing (EMDR) is a well-researched therapy that helps the brain reprocess painful memories so they feel
                less overwhelming.
              </p>
              <p>It&apos;s often used for trauma, anxiety, and experiences that talk therapy alone hasn&apos;t fully resolved.</p>
              <a className="btn btn-gold" href={practice.links.services}>
                Learn about EMDR
              </a>
              <Waves className="emdr-waves" />
            </aside>
          </div>
        </section>

        {/* TEAM */}
        <section className="team" id="team" aria-labelledby="team-h">
          <div className="wrap">
            <div className="section-head row">
              <div>
                <h2 id="team-h">Meet the people you&apos;d be talking to</h2>
                <p>Warm, experienced, and easy to talk to. Browse the team, or let us do the matching for you.</p>
              </div>
            </div>
          </div>
          <TeamCarousel startHref={practice.links.start} teamHref={practice.links.team} />
        </section>

        {/* PROMISE */}
        <section className="promise" aria-labelledby="promise-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="promise-h">You&apos;ll feel like we&apos;re all in for you.</h2>
              <p>That&apos;s our promise, and it shapes everything from your first phone call to your last session.</p>
            </div>
            <ul className="promise-row">
              {promise.map((p, i) => (
                <li key={p.title} data-reveal>
                  <span className="num" aria-hidden="true">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="reviews" aria-labelledby="reviews-h">
          <div className="wrap">
            <div className="section-head row">
              <h2 id="reviews-h">In their words</h2>
              <div className="actions">
                <a className="text-link" href={practice.links.reviews}>Read more reviews</a>
              </div>
            </div>
            <div className="review-row">
              {reviews.map((r) => (
                <figure key={r.who} data-reveal>
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>
                    <strong>{r.who}</strong> {r.where}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* STEPS + PRIVATE PAY */}
        <section className="start" id="start" aria-labelledby="start-h">
          <div className="wrap start-grid">
            <div>
              <div className="section-head left">
                <h2 id="start-h">Getting started is simple</h2>
                <p>Reaching out is often the hardest part. Here&apos;s what happens after you do.</p>
              </div>
              <ol className="steps">
                {steps.map((s, i) => (
                  <li key={s.title} data-reveal>
                    <span className="step-n" aria-hidden="true">{i + 1}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="pay" data-reveal aria-labelledby="pay-h">
              <h3 id="pay-h">Why private pay?</h3>
              <p>Your care is shaped by what you need, not by what an insurance plan will approve.</p>
              <ul>
                {privatePay.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a className="text-link" href="#faq">How out-of-network benefits work</a>
            </aside>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq" aria-labelledby="faq-h">
          <div className="wrap faq-grid">
            <div className="section-head left">
              <h2 id="faq-h">Common questions</h2>
              <p>
                Still wondering about something? Call <a href={`tel:${practice.tel}`}>{practice.phone}</a> and a real person will walk you through it.
              </p>
            </div>
            <div className="accordion">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className="plus" aria-hidden="true" />
                  </summary>
                  <p data-speakable>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta" aria-labelledby="cta-h">
          <div className="hero-sun cta-sun" aria-hidden="true" />
          <div className="wrap cta-in" data-reveal>
            <p className="kicker light">No pressure. Just information.</p>
            <h2 id="cta-h">Thinking about counseling?</h2>
            <p>Reach out with your questions, or let us match you with a therapist. Small steps can make a big difference.</p>
            <div className="actions center">
              <a className="btn btn-gold" href={practice.links.start}>Get started</a>
              <a className="btn btn-outline-light" href={`tel:${practice.tel}`}>Call {practice.phone}</a>
            </div>
            <p className="small light">
              Prefer email? <a href={`mailto:${practice.email}`}>{practice.email}</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-tag">
              {practice.pillars.map((p) => (
                <span key={p}>
                  {p}
                  <Dot />{" "}
                </span>
              ))}
            </p>
            <p className="footer-name">{practice.name}</p>
            <p>Private-pay counseling for individuals, couples, teens, and children, in person in Annapolis or online across Maryland.</p>
          </div>
          <div>
            <h2>Visit or call</h2>
            <address>
              {practice.street}
              <br />
              {practice.city}, {practice.region} {practice.zip}
              <br />
              <a href={`tel:${practice.tel}`}>{practice.phone}</a>
              <br />
              <a href={`mailto:${practice.email}`}>{practice.email}</a>
            </address>
          </div>
          <div>
            <h2>Hours</h2>
            <dl className="hours">
              {practice.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>
              <li><a href={practice.links.services}>Therapy services</a></li>
              <li><a href={practice.links.team}>Our therapists</a></li>
              <li><a href="#start">Getting started</a></li>
              <li><a href={practice.links.reviews}>Reviews</a></li>
              <li><a href={practice.links.blog}>Blog</a></li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-base">
          <p>If you&apos;re in crisis or need immediate support, call or text 988, or call 911 in an emergency.</p>
          <p>© {practice.name}. Designed by LMR Digital Marketing.</p>
        </div>
      </footer>
      <DemoSwitch current={1} />
    </div>
  );
}
