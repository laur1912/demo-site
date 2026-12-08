import type { Metadata } from "next";
import { BASE, LOGO, LIVE, contact, facts, faqs, services, rates, buildJsonLd } from "../content";
import { PageEffects, QuickAsk, WordRows, InsuranceSearch, OfficeMap, ReviewRotator, BookForm } from "../Widgets";
import "./v2.css";

const title = "HOPE Therapy Group | Therapy in San Diego, Los Angeles and Online in California";
const description =
  "Trauma-informed therapy for individuals, couples, families and children. Four offices in San Diego and Los Angeles, telehealth across California, most major insurance accepted, and most clients matched within 48 hours.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${BASE}/v2` },
  openGraph: { title, description, type: "website" },
};

const nav = [
  { label: "Services", href: "#services" },
  { label: "Insurance", href: "#insurance" },
  { label: "Locations", href: "#locations" },
  { label: "Answers", href: "#faq" },
];

const icons: Record<string, React.ReactNode> = {
  me: <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="15" r="8" /><path d="M9 42c1.5-9 7.5-14 15-14s13.5 5 15 14" /></svg>,
  couple: <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="17" cy="16" r="6.5" /><circle cx="32" cy="16" r="6.5" /><path d="M5 40c1-7 5.5-11 12-11 3 0 5.5 1 7.3 2.6M24.5 31.6C26.4 30 29 29 32 29c6.5 0 11 4 12 11" /></svg>,
  family: <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="13" cy="14" r="5.5" /><circle cx="35" cy="14" r="5.5" /><circle cx="24" cy="25" r="4.5" /><path d="M3 40c.8-7 4.5-11 10-11 2 0 3.7.5 5 1.4M45 40c-.8-7-4.5-11-10-11-2 0-3.7.5-5 1.4M15 44c.6-5 4-8 9-8s8.4 3 9 8" /></svg>,
  child: <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="7" /><path d="M13 42c1-7 5.5-11 11-11s10 4 11 11" /><path d="M36 8l2.5 2.5M40 15h3M12 8 9.5 10.5M8 15H5" /></svg>,
};

export default function HopeV2() {
  const jsonLd = buildJsonLd();
  return (
    <div className="hv2">
      <PageEffects scope=".hv2" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#main">
        Skip to content
      </a>

      {/* sun that rises as you scroll; decorative */}
      <div className="rail" aria-hidden="true">
        <span className="rail__line" />
        <span className="rail__sun" />
        <span className="rail__t rail__t--a">night</span>
        <span className="rail__t rail__t--b">morning</span>
      </div>

      <header className="hd" data-header>
        <div className="wrap hd__in">
          <a href={`${BASE}/v2`} className="hd__logo">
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
            {contact.phone}
          </a>
          <a className="pill pill--sun" href="#book">
            Book a session
          </a>
        </div>
      </header>

      <main id="main" className="sky">
        {/* HERO: night */}
        <section className="hero">
          <span className="hero__orb hero__orb--a" aria-hidden="true" />
          <span className="hero__orb hero__orb--b" aria-hidden="true" />
          <div className="wrap">
            <p className="hero__dict">
              <b>hope</b> <span>[hōp]</span> <i>noun</i> The belief that the future will be better than the present.
            </p>
            <div className="hero__word" aria-hidden="true">
              <span>h</span>
              <span className="hero__o">
                <span className="hero__sun" />
                <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                  <path d="M0 12 Q 12.5 4 25 12 T 50 12 T 75 12 T 100 12" />
                  <path d="M10 26 Q 22.5 18 35 26 T 60 26 T 85 26 T 110 26" />
                </svg>
              </span>
              <span>pe</span>
            </div>
            <div className="hero__row">
              <h1>Trauma-informed therapy in San Diego, Los Angeles and online across California</h1>
              <div className="hero__side">
                <p>
                  For individuals, couples, families and children. Most clients are matched with a therapist within 48
                  hours and meet within a week.
                </p>
                <div className="hero__ctas">
                  <a className="pill pill--sun" href="#book">
                    Find my therapist
                  </a>
                  <a className="pill pill--line" href="#ask">
                    I have a question first
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK ANSWERS: pre-dawn */}
        <section className="sec sec--dark" id="ask">
          <div className="wrap ask-wrap">
            <div className="sec__head" data-reveal>
              <p className="kicker">Quick answers</p>
              <h2>Ask the first thing on your mind</h2>
              <p>The questions people ask our intake team most, answered in a sentence or two.</p>
            </div>
            <div data-reveal>
              <QuickAsk />
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="sec sec--dark" id="services">
          <div className="wrap">
            <div className="sec__head sec__head--wide" data-reveal>
              <p className="kicker">Who we see</p>
              <h2>Who's coming in?</h2>
              <p className="hope-answer">
                HOPE Therapy Group offers individual, couples, family and children's therapy, in person at four offices or
                online anywhere in California.
              </p>
            </div>
            <div className="blobs">
              {services.map((s, i) => (
                <a key={s.key} href={s.href} className={`blob blob--${i}`} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="blob__shape">{icons[s.key]}</span>
                  <span className="blob__who">{s.who}</span>
                  <b>{s.name}</b>
                  <span className="blob__short">{s.short}</span>
                  <span className="blob__go" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* NUMBERS: blue hour */}
        <section className="sec nums-sec" aria-label="HOPE at a glance">
          <div className="wrap">
            <ul className="nums">
              {facts.map((f, i) => (
                <li key={f.unit} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                  <b>{f.big}</b>
                  <span className="nums__u">{f.unit}</span>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* JOURNEY WORDS: first light */}
        <section className="sec sec--light" id="journey">
          <div className="wrap journey">
            <div className="sec__head" data-reveal>
              <p className="kicker kicker--ink">What therapy looks like here</p>
              <h2>Four words we come back to</h2>
              <p>Tap a word to see what it means for you.</p>
            </div>
            <div data-reveal>
              <WordRows />
            </div>
          </div>
        </section>

        {/* INSURANCE: sunrise */}
        <section className="sec sec--light" id="insurance">
          <div className="wrap ins2">
            <div className="sec__head" data-reveal>
              <p className="kicker kicker--ink">Insurance and cost</p>
              <h2>Will my insurance cover it?</h2>
              <p className="hope-answer">
                Most likely. HOPE is in network with 12 major plans, including TRICARE and TriWest, and offers out of
                network benefits for PPO plans. The intake team checks your coverage before your first visit.
              </p>
              <dl className="rates2">
                {rates.map((r) => (
                  <div key={r.who}>
                    <dt>{r.who}, self-pay</dt>
                    <dd>{r.price}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-reveal>
              <InsuranceSearch />
            </div>
          </div>
        </section>

        {/* LOCATIONS: morning */}
        <section className="sec sec--light" id="locations">
          <div className="wrap">
            <div className="sec__head sec__head--wide" data-reveal>
              <p className="kicker kicker--ink">Locations</p>
              <h2>From Sherman Oaks to Chula Vista</h2>
              <p className="hope-answer">
                HOPE has offices in Eastlake (Chula Vista), Clairemont, Rancho Bernardo and Sherman Oaks. Telehealth is
                available anywhere in California.
              </p>
            </div>
            <div data-reveal>
              <OfficeMap variant="v2" />
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="sec sec--light" aria-label="Client reviews">
          <div className="wrap" data-reveal>
            <p className="kicker kicker--ink">In their words</p>
            <ReviewRotator />
          </div>
        </section>

        {/* FAQ: all answers open, for people and for answer engines */}
        <section className="sec sec--light" id="faq">
          <div className="wrap">
            <div className="sec__head sec__head--wide" data-reveal>
              <p className="kicker kicker--ink">Answers</p>
              <h2>Everything people ask before a first session</h2>
            </div>
            <dl className="faq2">
              {faqs.map((f) => (
                <div key={f.q} data-reveal>
                  <dt>
                    <small>{f.tag}</small>
                    {f.q}
                  </dt>
                  <dd className="hope-answer">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* BOOK: full morning */}
        <section className="sec book2" id="book">
          <div className="wrap book2__in">
            <div className="book2__copy" data-reveal>
              <span className="book2__sun" aria-hidden="true" />
              <h2>Good morning. Let's find your therapist.</h2>
              <p>
                Tell us a little about what brings you in. Our intake team matches you with a therapist, usually within
                48 hours, and sends your intake forms through TherapyPortal.
              </p>
              <p className="book2__contact">
                <a href={`tel:${contact.tel}`}>{contact.phone}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </div>
            <div className="book2__card">
              <BookForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="ft2">
        <div className="wrap">
          <p className="ft2__big" aria-hidden="true">hope</p>
          <div className="ft2__cols">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO} alt="HOPE Therapy Group" width={477} height={212} className="ft2__logo" />
              <p className="ft2__crisis">In crisis? Call or text 988, or call 911.</p>
            </div>
            <ul>
              {services.map((s) => (
                <li key={s.key}>
                  <a href={s.href}>{s.name}</a>
                </li>
              ))}
            </ul>
            <ul>
              <li><a href={`${LIVE}/our-team`}>Our team</a></li>
              <li><a href={`${LIVE}/new-client`}>New clients</a></li>
              <li><a href={`${LIVE}/resources`}>Resources and hotlines</a></li>
              <li><a href={`${LIVE}/blog`}>Blog</a></li>
              <li><a href={`${LIVE}/career`}>Join our team</a></li>
            </ul>
            <ul>
              <li><a href={`tel:${contact.tel}`}>{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
          </div>
          <div className="ft2__base">
            <span>© 2026 HOPE Therapy Group</span>
            <span>Demo by LMR Digital Marketing</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
