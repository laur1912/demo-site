import type { Metadata } from "next";
import { brand, journey, reviews, insurance, faqs, quickAnswers, glance } from "./content";
import { PageEffects, HeroVerbs, FeelingPicker, SpecialtyCards, StepTracker, BeforeAfterSwitch } from "./Interactive";
import beforeImg from "@/public/images/compare/empowered-home-before.jpg";
import { etDisplay, etUi, etText } from "./fonts";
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

const nav = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#story" },
  { label: "All Services", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact Us", href: "#start" },
];

export default function EmpoweredHome() {
  return (
    <div className={`et ${etDisplay.variable} ${etUi.variable} ${etText.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageEffects />
      <a href="#et-main" className="et-skip">
        Skip to content
      </a>

      <div className="et-topbar">
        <div className="et-wrap et-topbar-row">
          <span>
            <a href={brand.phoneHref}>{brand.phone}</a>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </span>
          <a href={brand.liveSite} className="et-topbar-promo">
            Get a copy of The Clinician&rsquo;s Guide To Business!
          </a>
        </div>
      </div>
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
          <a href="#start" className="et-btn et-btn-sm et-header-cta">
            Request an appointment
          </a>
        </div>
      </header>

      <main id="et-main">
        <section id="top" className="et-hero" aria-label="Introduction">
          <div className="et-hero-art" aria-hidden="true">
            <span className="et-ring r1" />
            <span className="et-ring r2" />
            <Skyline />
          </div>
          <div className="et-wrap et-hero-grid">
            <div>
              <HeroVerbs />
              <p className="et-lede">
                Experienced, trauma-informed therapists for individuals and couples dealing with anxiety, depression,
                relationship challenges and life changes. Meet in person in The Loop or virtually.
              </p>
              <div className="et-actions">
                <a href="#start" className="et-btn">
                  Request an appointment
                </a>
                <a href={brand.phoneHref} className="et-btn et-btn-outline">
                  Call {brand.phone}
                </a>
              </div>
            </div>
            <aside className="et-card et-glance" aria-labelledby="glance-h">
              <h2 id="glance-h">Empowered Therapy, at a glance</h2>
              <dl>
                {glance.map((g) => (
                  <div key={g.k}>
                    <dt>{g.k}</dt>
                    <dd>{g.v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section id="services" className="et-section et-peach">
          <div className="et-wrap">
            <div className="et-head" data-reveal>
              <h2>What brings you to therapy?</h2>
              <p>
                Our services support individuals and couples through anxiety, depression, women&rsquo;s issues, life
                changes and relationship concerns. Choose what sounds closest to see where we&rsquo;d start.
              </p>
            </div>
            <div data-reveal>
              <FeelingPicker />
            </div>
          </div>
        </section>

        <section id="specialties" className="et-section">
          <div className="et-wrap">
            <div className="et-head" data-reveal>
              <h2>What kinds of therapy does Empowered offer?</h2>
              <p>
                Along with talk therapy, our clinicians bring creative and body-based approaches into sessions. Try
                each card to get a feel for it.
              </p>
            </div>
            <SpecialtyCards />
          </div>
        </section>

        <section id="meet" className="et-section et-dark">
          <div className="et-wrap et-split">
            <div data-reveal>
              <h2>Therapy in The Loop, and online across Illinois and beyond</h2>
              <p className="et-on-dark">
                Meet your therapist at our downtown Chicago office, from home, or a mix of both. Many clients switch
                between them as work and life change.
              </p>
            </div>
            <div className="et-meet" data-reveal>
              <div className="et-meet-card">
                <h3>In person</h3>
                <p>
                  {brand.address.street}
                  <br />
                  {brand.address.city}
                </p>
              </div>
              <div className="et-meet-card">
                <h3>Virtual</h3>
                <p>Secure video sessions in Illinois, Michigan, Ohio, Vermont, Minnesota and PsyPact states.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="journey" className="et-section et-mist">
          <div className="et-wrap">
            <div className="et-head" data-reveal>
              <h2>How does therapy work at Empowered?</h2>
              <p>Therapy follows a clear structure and moves at a pace that fits you. Tap each step to see what happens.</p>
            </div>
            <div data-reveal>
              <StepTracker />
            </div>
          </div>
        </section>

        <section id="story" className="et-section">
          <div className="et-wrap et-split">
            <div data-reveal>
              <h2>Our story</h2>
              <p>
                Founder {brand.founder} has long been sought out for comfort and advice. As the practice grew, she
                built a team of highly qualified therapists, each bringing their own experience, to create a
                supportive place for people across Chicago.
              </p>
            </div>
            <div className="et-card et-mission" data-reveal>
              <h3>Our mission</h3>
              <p>
                To help each client move through anxiety, life changes, relationship concerns and other challenges.
                We work with all people and focus on women and couples who are ready to face their worries.
              </p>
            </div>
          </div>
        </section>

        <section id="reviews" className="et-section et-peach" aria-labelledby="reviews-h">
          <div className="et-wrap">
            <div className="et-head" data-reveal>
              <h2 id="reviews-h">Trusted by the Chicago community</h2>
            </div>
            <div className="et-reviews">
              {reviews.map((r, i) => (
                <figure className="et-card et-review" key={r.name} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
                  <Stars />
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>{r.name}, 5-star Google review</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="et-section">
          <div className="et-wrap et-split et-split-top">
            <div data-reveal>
              <h2>Frequently asked questions</h2>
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

        <section id="start" className="et-section et-dark">
          <div className="et-wrap et-split et-split-top">
            <div data-reveal>
              <h2>Start the process</h2>
              <p className="et-on-dark">Reaching out is the first step, and you don&rsquo;t need the words for everything yet.</p>
              <ol className="et-start-steps">
                <li>
                  <b>Contact us</b>
                  <span>Call, email or request an appointment. Our intake team will get back to you.</span>
                </li>
                <li>
                  <b>First session</b>
                  <span>Share your concerns in a confidential, safe space and set goals with your therapist.</span>
                </li>
                <li>
                  <b>Ongoing support</b>
                  <span>Your therapist sets a steady schedule so you keep moving forward.</span>
                </li>
              </ol>
            </div>
            <div className="et-card et-contact" data-reveal>
              <h3>Request an appointment</h3>
              <p>We&rsquo;ll reach out to schedule a time that works for you.</p>
              <div className="et-actions">
                <a href={brand.phoneHref} className="et-btn">
                  Call {brand.phone}
                </a>
                <a href={`mailto:${brand.email}`} className="et-btn et-btn-ghost">
                  Email us
                </a>
              </div>
              <p className="et-label">We also make using insurance easy</p>
              <ul className="et-tags">
                {insurance.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p className="et-small">
                Insurance questions? Email <a href={`mailto:${brand.billingEmail}`}>{brand.billingEmail}</a>.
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
            <h3>Location</h3>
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
            </p>
          </div>
          <div>
            <h3>In crisis?</h3>
            <p>
              Call or text <a href="tel:988">988</a>, or dial 911. Our team does not offer emergency services.
            </p>
          </div>
        </div>
        <div className="et-footer-base">
          <div className="et-wrap">
            Site owned by Empowered Therapy, Inc. | Designed by <b>LMR Digital Marketing</b>
          </div>
        </div>
      </footer>
      <BeforeAfterSwitch before={beforeImg} />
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

function Skyline() {
  return (
    <svg className="et-skyline" viewBox="0 0 600 160" preserveAspectRatio="xMidYMax slice">
      <path d="M0 160V110h30V80h24v30h20V60h34v100h14V92h30V40h12V22h8v18h12v120h18V100h26v60h16V70h36v90h16V104h26v56h22V84h32v76h14V50h18V30h6v20h18v110h20V96h28v64h18V76h30v84h20V112h30v48z" />
    </svg>
  );
}

// Vector redraw of the armchair logo on empoweredtherapy.org.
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
      <span className="et-wordmark-text">Empowered Therapy</span>
    </span>
  );
}
