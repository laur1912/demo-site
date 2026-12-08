import type { Metadata } from "next";
import { BASE, LOGO, LIVE, contact, facts, faqs, services, rates, reviews, buildJsonLd } from "../content";
import { PageEffects, Matcher, SunArc, InsuranceChips, OfficeMap, BookForm } from "../Widgets";
import "./v1.css";

const title = "HOPE Therapy Group | Therapy in San Diego, Los Angeles and Online in California";
const description =
  "Trauma-informed therapy for individuals, couples, families and children. Four offices in San Diego and Los Angeles, telehealth across California, most major insurance accepted, and most clients matched within 48 hours.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${BASE}/v1` },
  openGraph: { title, description, type: "website" },
};

const nav = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#journey" },
  { label: "Insurance", href: "#insurance" },
  { label: "Locations", href: "#locations" },
  { label: "FAQ", href: "#faq" },
];

const icons: Record<string, React.ReactNode> = {
  me: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="15" r="8" /><path d="M9 42c1.5-9 7.5-14 15-14s13.5 5 15 14" /></svg>
  ),
  couple: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="17" cy="16" r="6.5" /><circle cx="32" cy="16" r="6.5" /><path d="M5 40c1-7 5.5-11 12-11 3 0 5.5 1 7.3 2.6M24.5 31.6C26.4 30 29 29 32 29c6.5 0 11 4 12 11" /></svg>
  ),
  family: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="13" cy="14" r="5.5" /><circle cx="35" cy="14" r="5.5" /><circle cx="24" cy="25" r="4.5" /><path d="M3 40c.8-7 4.5-11 10-11 2 0 3.7.5 5 1.4M45 40c-.8-7-4.5-11-10-11-2 0-3.7.5-5 1.4M15 44c.6-5 4-8 9-8s8.4 3 9 8" /></svg>
  ),
  child: (
    <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="7" /><path d="M13 42c1-7 5.5-11 11-11s10 4 11 11" /><path d="M36 8l2.5 2.5M40 15h3M12 8 9.5 10.5M8 15H5" /></svg>
  ),
};

export default function HopeV1() {
  const jsonLd = buildJsonLd();
  return (
    <div className="hv1">
      <PageEffects scope=".hv1" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="hd" data-header>
        <div className="wrap hd__in">
          <a href={`${BASE}/v1`} className="hd__logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="HOPE Therapy Group home" width={477} height={212} />
          </a>
          <nav aria-label="Main">
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="hd__tel" href={`tel:${contact.tel}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
            {contact.phone}
          </a>
          <a className="btn btn--sun btn--sm" href="#book">
            Book an appointment
          </a>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero">
          <div className="hero__sky" aria-hidden="true">
            <span className="hero__ring hero__ring--1" />
            <span className="hero__ring hero__ring--2" />
            <span className="hero__sun" />
            <svg className="hero__waves" viewBox="0 0 600 60" preserveAspectRatio="none">
              <path d="M0 20 Q 37 6 75 20 T 150 20 T 225 20 T 300 20 T 375 20 T 450 20 T 525 20 T 600 20" />
              <path d="M30 40 Q 67 26 105 40 T 180 40 T 255 40 T 330 40 T 405 40 T 480 40 T 555 40" />
            </svg>
          </div>
          <div className="wrap hero__in">
            <div className="hero__copy">
              <p className="eyebrow">Therapy in San Diego, Los Angeles and online across California</p>
              <h1>
                The right therapist, <span className="hl">this week.</span>
              </h1>
              <p className="hero__lede">
                HOPE Therapy Group is a trauma-informed practice for individuals, couples, families and children. Tell
                us what's going on and we'll match you with a therapist who fits you and takes your insurance, usually
                within 48 hours.
              </p>
              <div className="hero__ctas">
                <a className="btn btn--sun" href="#book">
                  Start the conversation <span aria-hidden="true">→</span>
                </a>
                <a className="btn btn--ghost" href="#insurance">
                  Do you take my insurance?
                </a>
              </div>
            </div>
            <Matcher />
          </div>
          <ul className="proof" aria-label="At a glance">
            {facts.map((f) => (
              <li key={f.unit}>
                <b>
                  {f.big} {f.unit}
                </b>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* DEFINITION */}
        <section className="def" data-reveal>
          <div className="wrap def__in">
            <p className="def__word">
              HOPE <span>[hōp]</span> <em>noun</em>
            </p>
            <p className="def__text">The belief that the future will be better than the present.</p>
          </div>
        </section>

        {/* SERVICES */}
        <section className="sec" id="services">
          <div className="wrap">
            <div className="sec__head" data-reveal>
              <p className="eyebrow eyebrow--ink">Who we see</p>
              <h2>Who is coming in?</h2>
              <p className="hope-answer">
                HOPE offers individual, couples, family and children's therapy, in person in San Diego and Los Angeles
                or online anywhere in California.
              </p>
            </div>
            <div className="svc">
              {services.map((s, i) => (
                <a key={s.key} className={`svc__card svc__card--${i}`} href={s.href} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="svc__icon">{icons[s.key]}</span>
                  <small>{s.who}</small>
                  <h3>{s.name}</h3>
                  <p>{s.body}</p>
                  <span className="svc__more">
                    Learn more <span aria-hidden="true">→</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="svc__also" data-reveal>
              Also: grief and loss, anger, addiction, LGBTQI concerns, and support for military families through TRICARE
              and TriWest. <a href="#book">Ask our intake team</a> about anything not listed.
            </p>
          </div>
        </section>

        {/* JOURNEY */}
        <section className="sec sec--lilac" id="journey">
          <div className="wrap">
            <div className="sec__head" data-reveal>
              <p className="eyebrow eyebrow--ink">What therapy looks like at HOPE</p>
              <h2>Embrace, discover, heal, hope</h2>
              <p>Tap each step and watch the sun come up.</p>
            </div>
            <div data-reveal>
              <SunArc />
            </div>
          </div>
        </section>

        {/* INSURANCE */}
        <section className="sec" id="insurance">
          <div className="wrap ins-wrap">
            <div className="sec__head sec__head--left" data-reveal>
              <p className="eyebrow eyebrow--ink">Insurance</p>
              <h2>Most of our clients use insurance</h2>
              <p className="hope-answer">
                We're in network with most major plans, including TRICARE and TriWest, and offer out of network benefits
                for PPO plans. We check your coverage for you before your first appointment.
              </p>
              <details className="rates">
                <summary>Paying without insurance? See self-pay rates</summary>
                <ul>
                  {rates.map((r) => (
                    <li key={r.who}>
                      <span>{r.who}</span>
                      <b>{r.price}</b>
                    </li>
                  ))}
                </ul>
                <p>Per session. Fees are reviewed once a year. We don't bill secondary insurance.</p>
              </details>
            </div>
            <div data-reveal>
              <InsuranceChips />
            </div>
          </div>
        </section>

        {/* LOCATIONS */}
        <section className="sec sec--blue" id="locations">
          <div className="wrap">
            <div className="sec__head" data-reveal>
              <p className="eyebrow">Locations</p>
              <h2>Four offices, or online from home</h2>
              <p className="hope-answer">
                Meet in person in Chula Vista, Clairemont, Rancho Bernardo or Sherman Oaks, or by video from anywhere in
                California.
              </p>
            </div>
            <div data-reveal>
              <OfficeMap variant="v1" />
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="sec" aria-labelledby="rev-h">
          <div className="wrap">
            <div className="sec__head" data-reveal>
              <p className="eyebrow eyebrow--ink">Client reviews</p>
              <h2 id="rev-h">“A great fit on the first visit”</h2>
              <p>Names and identifying details are left out to protect client privacy.</p>
            </div>
          </div>
          <ul className="revs" tabIndex={0} aria-label="Client reviews, scroll sideways for more">
            {reviews.map((r, i) => (
              <li key={i} className={`revs__card revs__card--${i % 3}`}>
                <span aria-hidden="true" className="revs__mark">“</span>
                <p>{r}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section className="sec sec--lilac" id="faq">
          <div className="wrap faq">
            <div className="sec__head sec__head--left" data-reveal>
              <p className="eyebrow eyebrow--ink">FAQ</p>
              <h2>Quick answers</h2>
              <p>
                Still wondering about something? Call the intake line at{" "}
                <a href={`tel:${contact.tel}`}>{contact.phone}</a>.
              </p>
            </div>
            <div className="faq__list">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0} data-reveal>
                  <summary>
                    <small>{f.tag}</small>
                    <span>{f.q}</span>
                  </summary>
                  <p className="hope-answer">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BOOK */}
        <section className="book" id="book">
          <div className="book__sky" aria-hidden="true">
            <span className="book__sun" />
          </div>
          <div className="wrap book__in">
            <div className="book__copy">
              <p className="eyebrow eyebrow--ink">Schedule an appointment</p>
              <h2>Let's find your therapist</h2>
              <ol>
                <li>Tell us a little about what brings you in.</li>
                <li>Our intake team matches you with a therapist, usually within 48 hours.</li>
                <li>You get your intake forms through TherapyPortal, then meet within about a week.</li>
              </ol>
              <p className="book__contact">
                Intake line <a href={`tel:${contact.tel}`}>{contact.phone}</a>
                <br />
                Email <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </div>
            <div className="book__card">
              <BookForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="wrap ft__in">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="HOPE Therapy Group" width={477} height={212} className="ft__logo" />
            <p>Trauma-informed therapy for individuals, couples, families and children across California.</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {services.map((s) => (
                <li key={s.key}>
                  <a href={s.href}>{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Practice</h3>
            <ul>
              <li><a href={`${LIVE}/our-team`}>Our team</a></li>
              <li><a href={`${LIVE}/new-client`}>New clients</a></li>
              <li><a href={`${LIVE}/resources`}>Resources and hotlines</a></li>
              <li><a href={`${LIVE}/blog`}>Blog</a></li>
              <li><a href={`${LIVE}/career`}>Join our team</a></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={`tel:${contact.tel}`}>{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
            <p className="ft__crisis">In crisis? Call or text 988, or call 911.</p>
          </div>
        </div>
        <div className="wrap ft__base">
          <span>© 2026 HOPE Therapy Group</span>
          <span>Demo by LMR Digital Marketing</span>
        </div>
      </footer>
    </div>
  );
}
