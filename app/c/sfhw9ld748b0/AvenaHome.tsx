import { avena, nav, ticker, steps, quickAnswers, faqs, photos, unsplash, insurance, specialties } from "./content";
import { Svg } from "./Icons";
import { PageEffects, HeroVideo, SpecialtyExplorer, InsurancePicker, ContactDock, ConsultForm, ReviewBar } from "./Interactive";
import { avV1Display, avV1Text, avV2Display, avV2Text, avScript } from "./fonts";
import "./avena.css";

export const SLUG = "sfhw9ld748b0";

export function jsonLd(version: 1 | 2) {
  const url = `https://demos.marketinglmr.com/c/${SLUG}/v${version}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalBusiness", "MedicalClinic"],
        "@id": `${avena.liveSite}/#practice`,
        name: avena.name,
        url: avena.liveSite,
        slogan: "Mindful growth. Holistic healing. A better you.",
        description:
          "Group practice of psychologists and therapists offering virtual individual, couples and group therapy across New York and New Jersey.",
        telephone: "+1-212-906-4495",
        email: avena.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: avena.address.street,
          addressLocality: avena.address.city,
          addressRegion: avena.address.region,
          postalCode: avena.address.zip,
          addressCountry: "US",
        },
        areaServed: [
          { "@type": "State", name: "New York" },
          { "@type": "State", name: "New Jersey" },
        ],
        medicalSpecialty: "Psychiatric",
        availableService: specialties.map((s) => ({ "@type": "MedicalTherapy", name: s.name })),
        paymentAccepted: insurance.map((i) => i.name).join(", "),
        sameAs: [avena.instagram, avena.facebook],
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: `${avena.name} | Virtual Therapy in New York & New Jersey`,
        about: { "@id": `${avena.liveSite}/#practice` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".av-qa-a"] },
      },
      {
        "@type": "FAQPage",
        mainEntity: [...quickAnswers, ...faqs].map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`av-wordmark${light ? " is-light" : ""}`}>
      <span className="av-wordmark-name">Avena</span>
      <span className="av-wordmark-sub">Psychological Services</span>
    </span>
  );
}

export function AvenaHome({ version }: { version: 1 | 2 }) {
  const fonts =
    (version === 1 ? `${avV1Display.variable} ${avV1Text.variable}` : `${avV2Display.variable} ${avV2Text.variable}`) +
    ` ${avScript.variable}`;
  return (
    <div className={`av ${fonts}`} data-theme={`v${version}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(version)) }} />
      <PageEffects />
      <ReviewBar version={version} />
      <a className="av-skip" href="#main">
        Skip to content
      </a>

      {/* Running banner, top of page */}
      <div className="av-ticker" aria-label="At a glance">
        <div className="av-ticker-track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1 ? true : undefined}>
              {ticker.map((t) => (
                <li key={t}>
                  <span className="av-spark" aria-hidden="true">
                    ✦
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Header: contact gets its own clear spot instead of a crammed corner */}
      <header className="av-header">
        <div className="av-wrap av-header-inner">
          <a href="#top" className="av-logo" aria-label="Avena Psychological Services, home">
            <Wordmark />
          </a>
          <nav aria-label="Main" className="av-nav">
            {nav.map((n) => (
              <a key={n.label} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="av-header-cta">
            <a href={avena.phoneHref} className="av-header-phone">
              <span className="av-header-phone-icon">
                <Svg name="phone" size={16} />
              </span>
              <span>
                <small>Call us</small>
                {avena.phone}
              </span>
            </a>
            <a href="#contact" className="av-btn av-btn-primary av-btn-sm av-glow">
              Book a consult
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero: split layout, her moving image in an arch with photo and seal */}
        <section id="top" className="av-hero">
          <div className="av-hero-blob" aria-hidden="true" />
          <div className="av-wrap av-hero-grid">
            <div className="av-hero-copy" data-reveal>
              <p className="av-eyebrow">Virtual therapy in New York City and New Jersey</p>
              <h1 className="av-h1">
                Mindful growth.
                <br />
                Holistic healing.
                <span className="av-script av-h1-script">a better you.</span>
              </h1>
              <p className="av-hero-lede">
                Psychologists and therapists who meet you by video, wherever you are in the two states. Bring your whole
                self. Sweatpants welcome.
              </p>
              <div className="av-hero-ctas">
                <a href="#contact" className="av-btn av-btn-primary av-glow">
                  Schedule a consultation <Svg name="arrow" size={18} />
                </a>
                <a href="#insurance" className="av-btn av-btn-outline">
                  Check my insurance
                </a>
              </div>
              <div className="av-hero-contact" aria-label="Contact Avena">
                <span className="av-hero-status">
                  <span className="av-dot" aria-hidden="true" /> Openings this week
                </span>
                <a href={avena.phoneHref}>
                  <Svg name="phone" size={16} /> {avena.phone}
                </a>
                <a href={avena.emailHref}>
                  <Svg name="mail" size={16} /> {avena.email}
                </a>
                <span className="av-hero-social">
                  <a href={avena.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <Svg name="ig" size={16} />
                  </a>
                  <a href={avena.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <Svg name="fb" size={16} />
                  </a>
                </span>
              </div>
            </div>
            <div className="av-hero-media">
              <div className="av-arch">
                <HeroVideo poster={unsplash(photos.heroPoster, 1200)} />
              </div>
              <figure className="av-hero-pop">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={unsplash(photos.videoCall, 520, 520)} alt="A smiling woman on a video session from a bright room" />
              </figure>
              <div className="av-seal" aria-hidden="true">
                <svg viewBox="0 0 200 200">
                  <defs>
                    <path id="av-seal-path" d="M100,26 A74,74 0 0,1 174,100 A74,74 0 0,1 100,174 A74,74 0 0,1 26,100 A74,74 0 0,1 100,26" />
                  </defs>
                  <text>
                    <textPath href="#av-seal-path" textLength="458" lengthAdjust="spacing">In-network · Aetna · BCBS · UnitedHealthcare · Private pay ·</textPath>
                  </text>
                </svg>
                <span className="av-seal-core">
                  <Svg name="check" size={30} />
                </span>
              </div>
              <div className="av-hero-chip">
                <strong>Within a week</strong>
                <span>typical wait for a first session</span>
              </div>
            </div>
          </div>
        </section>

        {/* About: marker swipes replace the fuchsia highlight bars */}
        <section id="about" className="av-section av-about">
          <div className="av-wrap av-about-grid">
            <div data-reveal>
              <p className="av-eyebrow">About Avena</p>
              <h2 className="av-h2">
                Raising the standard for mental health in <em>New York</em> and <em>New Jersey.</em>
              </h2>
            </div>
            <div className="av-about-body" data-reveal>
              <p className="av-lead">
                <mark className="av-mark">It takes guts to invest in your mental health,</mark> and we&rsquo;re here
                for it.
              </p>
              <p>
                Avena is a group practice of psychologists and therapists who take the work seriously and ourselves a
                little less so. Sessions follow your goals and a pace that feels right, including the things you
                haven&rsquo;t said out loud yet.
              </p>
              <p>
                <mark className="av-mark">Our clinicians bring years of experience and a real love for this work.</mark>{" "}
                They keep up with current research and remember what you talked about last week.
              </p>
              <a href="#contact" className="av-btn av-btn-primary av-glow">
                Get started <Svg name="arrow" size={18} />
              </a>
            </div>
          </div>
          <div className="av-wrap av-about-photos" data-reveal>
            <figure className="av-photo av-photo-tall">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={unsplash(photos.coupleWater, 900, 1100)} alt="A couple laughs together by the water with the city behind them" loading="lazy" />
            </figure>
            <blockquote className="av-quote">
              <p>&ldquo;The good life is a process, not a state of being. It is a direction, not a destination.&rdquo;</p>
              <cite>Carl Rogers</cite>
            </blockquote>
            <figure className="av-photo av-photo-wide">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={unsplash(photos.window, 1400, 900)} alt="A woman reads by a sunny window with a mug in her hand" loading="lazy" />
            </figure>
          </div>
        </section>

        {/* Quick answers for people and answer engines */}
        <section className="av-section av-qa" aria-labelledby="av-qa-title">
          <div className="av-wrap">
            <div className="av-head" data-reveal>
              <p className="av-eyebrow">Quick answers</p>
              <h2 className="av-h2" id="av-qa-title">
                The four things everyone asks first.
              </h2>
            </div>
            <dl className="av-qa-grid">
              {quickAnswers.map((qa, i) => (
                <div key={qa.q} className="av-qa-card" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <dt className="av-qa-q">{qa.q}</dt>
                  <dd className="av-qa-a">{qa.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Specialties: icons, filterable */}
        <section id="services" className="av-section av-services">
          <div className="av-wrap">
            <div className="av-head av-head-split" data-reveal>
              <div>
                <p className="av-eyebrow">Therapy services</p>
                <h2 className="av-h2">Whatever brought you here, we&rsquo;ve likely helped someone through it.</h2>
              </div>
              <p className="av-head-note">
                Filter by how you&rsquo;d like to meet, what you&rsquo;re facing or who you are.
              </p>
            </div>
            <SpecialtyExplorer />
          </div>
        </section>

        {/* Insurance: clickable */}
        <section id="insurance" className="av-section av-insurance">
          <div className="av-wrap av-ins-grid">
            <div data-reveal>
              <p className="av-eyebrow">Insurance &amp; private pay</p>
              <h2 className="av-h2">Insurance, sorted.</h2>
              <p className="av-body">
                Avena is in-network with Aetna, Blue Cross Blue Shield and UnitedHealthcare. The UnitedHealthcare
                contract also covers Optum, Oscar, Oxford and UMR plans. Prefer private pay? That works too.
              </p>
              <a className="av-textlink" href="#faq">
                More payment questions in the FAQ
              </a>
            </div>
            <div data-reveal>
              <InsurancePicker />
            </div>
          </div>
        </section>

        {/* How it starts */}
        <section id="start" className="av-section av-steps">
          <div className="av-wrap">
            <div className="av-head" data-reveal>
              <p className="av-eyebrow">How it works</p>
              <h2 className="av-h2">Starting is the easy part.</h2>
            </div>
            <ol className="av-steps-list">
              {steps.map((s, i) => (
                <li key={s.title} className="av-step" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="av-step-num">0{i + 1}</span>
                  <h3 className="av-h3">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why Avena */}
        <section className="av-why">
          <div className="av-wrap av-why-grid">
            <figure className="av-why-photo" data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={unsplash(photos.manLaptop, 1000, 1100)} alt="A man smiles at his laptop during an online session" loading="lazy" />
            </figure>
            <div className="av-why-copy" data-reveal>
              <p className="av-eyebrow av-eyebrow-light">Why choose Avena</p>
              <h2 className="av-h2">Clinicians who know New York, and know their stuff.</h2>
              <ul className="av-why-list">
                <li>
                  <Svg name="check" size={20} /> Highly educated psychologists and therapists
                </li>
                <li>
                  <Svg name="check" size={20} /> Highly experienced, on a diverse team
                </li>
                <li>
                  <Svg name="check" size={20} /> Up to date with the latest research
                </li>
                <li>
                  <Svg name="check" size={20} /> LGBTQIA+ affirming
                </li>
              </ul>
              <a href="#contact" className="av-btn av-btn-light av-glow">
                Contact our team
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="av-section av-faq">
          <div className="av-wrap av-faq-grid">
            <div data-reveal>
              <p className="av-eyebrow">FAQ</p>
              <h2 className="av-h2">Good questions. We hear them a lot.</h2>
              <p className="av-body">
                Still wondering about something? Call{" "}
                <a className="av-textlink" href={avena.phoneHref}>
                  {avena.phone}
                </a>{" "}
                or email{" "}
                <a className="av-textlink" href={avena.emailHref}>
                  {avena.email}
                </a>
                .
              </p>
            </div>
            <div className="av-faq-list">
              {faqs.map((f, i) => (
                <details key={f.q} className="av-faq-item" open={i === 0}>
                  <summary>
                    {f.q}
                    <span className="av-faq-plus" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="av-contact">
          <div className="av-wrap av-contact-grid">
            <div data-reveal>
              <p className="av-eyebrow av-eyebrow-light">Schedule an appointment</p>
              <h2 className="av-h2">
                You deserve a place where you can <span className="av-script av-h2-script">be yourself.</span>
              </h2>
              <p className="av-contact-lede">
                Reach out however feels easiest. Someone from our team will get back to you to set up a consultation.
              </p>
              <div className="av-contact-cards">
                <a href={avena.phoneHref} className="av-contact-card">
                  <span className="av-contact-icon">
                    <Svg name="phone" size={20} />
                  </span>
                  <span>
                    <small>Call us</small>
                    <strong>{avena.phone}</strong>
                  </span>
                </a>
                <a href={avena.emailHref} className="av-contact-card">
                  <span className="av-contact-icon">
                    <Svg name="mail" size={20} />
                  </span>
                  <span>
                    <small>Email</small>
                    <strong className="av-break">{avena.email}</strong>
                  </span>
                </a>
              </div>
              <p className="av-crisis">
                In a mental health emergency, call or text <a href="tel:988">988</a>, or call <a href="tel:911">911</a>.
              </p>
            </div>
            <ConsultForm />
          </div>
        </section>
      </main>

      <footer className="av-footer">
        <div className="av-wrap av-footer-grid">
          <div>
            <Wordmark light />
            <p className="av-footer-tag">Virtual therapy across New York and New Jersey.</p>
            <div className="av-footer-social">
              <a href={avena.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Svg name="ig" size={20} />
              </a>
              <a href={avena.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Svg name="fb" size={20} />
              </a>
            </div>
          </div>
          <nav aria-label="Footer" className="av-footer-nav">
            {nav.map((n) => (
              <a key={n.label} href={n.href}>
                {n.label}
              </a>
            ))}
            <a href="#contact">Contact</a>
          </nav>
          <div className="av-footer-contact">
            <p className="av-footer-h">Get in touch</p>
            <a href={avena.phoneHref}>{avena.phone}</a>
            <a href={avena.emailHref}>{avena.email}</a>
            <p>
              Mailing address
              <br />
              {avena.address.street}
              <br />
              {avena.address.city}, {avena.address.region} {avena.address.zip}
            </p>
          </div>
        </div>
        <div className="av-wrap av-footer-base">
          <span>© 2027 Avena Psychological Services</span>
          <span>Stock photos from Unsplash. Demo by LMR Digital Marketing.</span>
        </div>
      </footer>

      <ContactDock />
    </div>
  );
}
