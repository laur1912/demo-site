import type { Metadata } from "next";
import { brand, nav, journey, reviews, insurance, faqs, quickAnswers } from "./content";
import { PageEffects, HeroStage, FeelingPicker, SpecialtyCards, MeetToggle } from "./Interactive";
import { etDisplay, etText } from "./fonts";
import "./empowered.css";

const title = "Empowered Therapy | Trauma-Informed Therapy in Chicago";
const description =
  "Trauma-informed therapy for individuals and couples in Chicago's Loop and online in Illinois and other PsyPact states. Anxiety, depression, couples, trauma, EMDR, IFS, art and dance movement therapy.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/empowered" },
  openGraph: { title, description, type: "website" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalClinic", "LocalBusiness"],
      "@id": `${brand.liveSite}#practice`,
      name: brand.name,
      url: brand.liveSite,
      slogan: brand.tagline.join(", "),
      description,
      telephone: "+1-312-702-7809",
      faxNumber: "+1-312-312-7064",
      email: brand.email,
      founder: { "@type": "Person", name: brand.founder },
      address: {
        "@type": "PostalAddress",
        streetAddress: brand.address.street,
        addressLocality: "Chicago",
        addressRegion: "IL",
        postalCode: "60601",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "City", name: "Chicago" },
        ...["Illinois", "Michigan", "Ohio", "Vermont", "Minnesota"].map((name) => ({ "@type": "State", name })),
      ],
      medicalSpecialty: "Psychiatric",
      paymentAccepted: insurance.join(", "),
      availableService: [
        "Anxiety therapy",
        "Depression therapy",
        "Couples therapy",
        "Women's issues",
        "Grief counseling",
        "Medication management",
        "Perinatal therapy",
        "Trauma therapy",
        "EMDR",
        "Internal Family Systems",
        "Art therapy",
        "Dance Movement Therapy",
        "LGBTQIA+ and gender affirming therapy",
        "Eating disorder therapy",
      ].map((name) => ({ "@type": "MedicalTherapy", name })),
    },
    {
      "@type": "FAQPage",
      mainEntity: [...quickAnswers, ...faqs].map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "HowTo",
      name: "How to start therapy at Empowered Therapy",
      step: journey.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body })),
    },
  ],
};

export default function EmpoweredHome() {
  return (
    <div className={`et ${etDisplay.variable} ${etText.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageEffects />
      <a href="#et-main" className="et-skip">
        Skip to content
      </a>

      <header className="et-header">
        <div className="et-wrap et-header-row">
          <a href="#top" className="et-logo" aria-label={`${brand.name}, top of page`}>
            <Logo />
          </a>
          <nav aria-label="Main" className="et-nav">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="et-header-cta">
            <a href={brand.phoneHref} className="et-phone">
              {brand.phone}
            </a>
            <a href="#start" className="et-btn et-btn-solid et-btn-sm">
              Get started
            </a>
          </div>
        </div>
      </header>

      <main id="et-main">
        <section id="top" aria-label="Introduction">
          <HeroStage>
            <p className="et-lede">
              Experienced, trauma-informed therapists for individuals and couples. Meet us in The Loop or on
              video across Illinois and beyond.
            </p>
            <div className="et-hero-actions">
              <a href="#start" className="et-btn et-btn-solid">
                Get started
              </a>
              <a href="#services" className="et-btn et-btn-ghost">
                Find your fit
              </a>
            </div>
            <ul className="et-trust">
              <li>
                <Stars /> 5-star Google reviews
              </li>
              <li>In network with BCBS, Aetna and United</li>
            </ul>
          </HeroStage>
        </section>

        <div className="et-marquee" aria-hidden="true">
          <div className="et-marquee-track">
            {Array.from({ length: 2 }, (_, k) => (
              <span key={k}>
                {[
                  "Anxiety",
                  "Couples",
                  "Women's issues",
                  "Grief",
                  "Perinatal",
                  "Trauma",
                  "LGBTQIA+ affirming",
                  "Eating disorders",
                  "Medication management",
                  "Life transitions",
                ].map((w) => (
                  <em key={w + k}>{w}</em>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section id="services" className="et-section">
          <div className="et-wrap">
            <div className="et-section-head" data-reveal>
              <p className="et-eyebrow">Overcome life&rsquo;s challenges</p>
              <h2 className="et-h2">What&rsquo;s going on for you right now?</h2>
              <p className="et-sub">Pick whatever feels closest. We&rsquo;ll show you where we&rsquo;d start.</p>
            </div>
            <div data-reveal>
              <FeelingPicker />
            </div>
          </div>
        </section>

        <section id="specialties" className="et-section et-section-tint">
          <div className="et-wrap">
            <div className="et-section-head" data-reveal>
              <p className="et-eyebrow">Specialties</p>
              <h2 className="et-h2">More than talking on a couch</h2>
              <p className="et-sub">
                Our clinicians bring creative and body-based approaches into the room. Play with the cards to get a
                feel for each one.
              </p>
            </div>
            <SpecialtyCards />
          </div>
        </section>

        <section id="journey" className="et-section">
          <div className="et-wrap et-journey-grid">
            <div className="et-section-head et-sticky" data-reveal>
              <p className="et-eyebrow">How therapy works</p>
              <h2 className="et-h2">Your path, one step at a time</h2>
              <p className="et-sub">Scroll to walk it. You can stop, rest or circle back whenever you need.</p>
            </div>
            <ol className="et-journey">
              <span className="et-journey-line" aria-hidden="true" />
              {journey.map((s, i) => (
                <li key={s.title} className="et-step">
                  <span className="et-step-num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="meet" className="et-section et-section-dark">
          <div className="et-wrap et-meet-grid">
            <div data-reveal>
              <p className="et-eyebrow">Hybrid by design</p>
              <h2 className="et-h2">Meet us where life happens</h2>
              <p className="et-sub">
                Sit down with us in person downtown, or log in from home. Same therapist, same care.
              </p>
            </div>
            <div data-reveal>
              <MeetToggle />
            </div>
          </div>
        </section>

        <section id="story" className="et-section">
          <div className="et-wrap et-story">
            <div className="et-story-card" data-reveal>
              <p className="et-eyebrow">Our story</p>
              <h2 className="et-h2">Built by a therapist who wanted more room for people</h2>
              <p>
                {brand.founder} started Empowered Therapy as a solo practice. As more people found their way to her
                door, she brought on therapists who shared her approach, and the practice grew into the team it is
                today.
              </p>
            </div>
            <div className="et-story-card et-mission" data-reveal style={{ ["--d" as string]: "120ms" }}>
              <p className="et-eyebrow">Our mission</p>
              <p className="et-big">
                Helping people move through anxiety, change and relationship strain, with a special focus on women
                and couples.
              </p>
            </div>
          </div>
        </section>

        <section id="reviews" className="et-section et-section-tint" aria-labelledby="reviews-h">
          <div className="et-wrap">
            <div className="et-section-head" data-reveal>
              <p className="et-eyebrow">Kind words</p>
              <h2 className="et-h2" id="reviews-h">
                Trusted by the Chicago community
              </h2>
            </div>
            <div className="et-reviews">
              {reviews.map((r, i) => (
                <figure className="et-review" key={r.name} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                  <Stars />
                  <blockquote className="et-review-text">{r.quote}</blockquote>
                  <figcaption>{r.name}, 5-star Google review</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="et-section">
          <div className="et-wrap et-faq-grid">
            <div data-reveal>
              <p className="et-eyebrow">Quick answers</p>
              <h2 className="et-h2">Good questions to ask a therapy practice</h2>
              <dl className="et-quick">
                {quickAnswers.map((f) => (
                  <div key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="et-faq" data-reveal>
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    <span>{f.q}</span>
                    <span className="et-plus" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="start" className="et-section et-start">
          <div className="et-wrap">
            <div className="et-start-card" data-reveal>
              <div className="et-blobs small" aria-hidden="true">
                <span className="et-blob b1" />
                <span className="et-blob b2" />
              </div>
              <p className="et-eyebrow">Start the process</p>
              <h2 className="et-h2">Ready when you are</h2>
              <ol className="et-start-steps">
                <li>
                  <strong>Contact us.</strong> Call, email or fill out our form.
                </li>
                <li>
                  <strong>First session.</strong> Meet your therapist and set your goals.
                </li>
                <li>
                  <strong>Keep going.</strong> Ongoing support that adjusts as you grow.
                </li>
              </ol>
              <div className="et-hero-actions">
                <a href={brand.phoneHref} className="et-btn et-btn-solid">
                  Call {brand.phone}
                </a>
                <a href={`mailto:${brand.email}`} className="et-btn et-btn-ghost">
                  Email us
                </a>
              </div>
              <p className="et-insurance">
                <span>We accept</span>
                {insurance.map((i) => (
                  <span key={i} className="et-ins">
                    {i}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="et-footer">
        <div className="et-wrap et-footer-grid">
          <div>
            <Logo light />
            <p className="et-footer-tag">{brand.tagline.join(" · ")}</p>
          </div>
          <div>
            <h3>Visit</h3>
            <p>
              {brand.address.street}
              <br />
              {brand.address.city}
            </p>
          </div>
          <div>
            <h3>Contact</h3>
            <p>
              <a href={brand.phoneHref}>{brand.phone}</a>
              <br />
              Fax {brand.fax}
              <br />
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              <br />
              Billing: <a href={`mailto:${brand.billingEmail}`}>{brand.billingEmail}</a>
            </p>
          </div>
          <div>
            <h3>Crisis?</h3>
            <p>
              If you are in crisis, call or text <a href="tel:988">988</a> or dial 911. Our team does not offer
              emergency services.
            </p>
          </div>
        </div>
        <div className="et-wrap et-footer-base">
          <span>
            © 2026 {brand.name}. Demo redesign concept.
          </span>
          <a href={brand.liveSite}>Visit the current site</a>
        </div>
      </footer>
    </div>
  );
}

function Stars() {
  return (
    <span className="et-stars" aria-label="5 out of 5 stars" role="img">
      ★★★★★
    </span>
  );
}

// Vector redraw of the armchair logo on empoweredtherapy.org, plus a wordmark.
function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`et-wordmark${light ? " is-light" : ""}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#2c3338" />
        <circle cx="24" cy="24" r="20.5" fill="#fff" />
        <circle cx="24" cy="24" r="18.5" fill="#38a399" />
        <g fill="#b9f3e4" stroke="#2a8f85" strokeWidth="1.2" strokeLinejoin="round">
          <rect x="15.5" y="13" width="17" height="12" rx="3.5" />
          <rect x="11" y="20" width="6" height="12" rx="2.6" />
          <rect x="31" y="20" width="6" height="12" rx="2.6" />
          <rect x="16.5" y="24" width="15" height="8" rx="1.5" />
          <rect x="15" y="32" width="3" height="3.5" rx="1" />
          <rect x="30" y="32" width="3" height="3.5" rx="1" />
        </g>
      </svg>
      <span>
        Empowered<b>Therapy</b>
      </span>
    </span>
  );
}
