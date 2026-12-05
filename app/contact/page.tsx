import type { Metadata } from "next";
import { brand, nav, heroFacts, faqs, whoWeHelp, steps } from "./content";
import { ContactForm, NeedPicker, PageEffects, StepTabs } from "./Interactive";
import { mhDisplay, mhText } from "./fonts";
import "./contact.css";

const title = "Contact Marigold House Counseling | Therapy in Asheville, NC";
const description =
  "Contact Marigold House Counseling in Asheville, NC. Free 15-minute phone consult, replies within one business day, in network with BCBS NC, Aetna, Cigna and UnitedHealthcare. In person or by video across North Carolina.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, type: "website" },
};

const address = {
  "@type": "PostalAddress",
  streetAddress: brand.address.street,
  addressLocality: brand.address.locality,
  addressRegion: brand.address.region,
  postalCode: brand.address.postalCode,
  addressCountry: "US",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${brand.url}/contact#page`,
      url: `${brand.url}/contact`,
      name: "Contact Marigold House Counseling",
      description,
      about: { "@id": `${brand.url}#practice` },
      mainEntity: { "@id": `${brand.url}#practice` },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: brand.url },
          { "@type": "ListItem", position: 2, name: "Contact", item: `${brand.url}/contact` },
        ],
      },
    },
    {
      "@type": ["LocalBusiness", "MedicalClinic"],
      "@id": `${brand.url}#practice`,
      name: brand.name,
      url: brand.url,
      telephone: "+1-828-555-0172",
      email: brand.email,
      address,
      geo: { "@type": "GeoCoordinates", latitude: 35.5966, longitude: -82.5541 },
      areaServed: [
        { "@type": "City", name: "Asheville" },
        { "@type": "State", name: "North Carolina" },
      ],
      medicalSpecialty: "Psychiatric",
      priceRange: "$$",
      paymentAccepted: "Blue Cross NC, Aetna, Cigna, UnitedHealthcare, self-pay",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "08:00",
          closes: "18:00",
        },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "08:00", closes: "14:00" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "new client intake",
          telephone: "+1-828-555-0172",
          email: brand.email,
          areaServed: "US-NC",
          availableLanguage: ["English", "Spanish"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
        },
      ],
      employee: { "@type": "Person", name: brand.coordinator.name, jobTitle: "Client Care Coordinator" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "HowTo",
      name: "How to start therapy at Marigold House Counseling",
      totalTime: "P7D",
      step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body })),
    },
  ],
};

export default function ContactPage() {
  return (
    <div className={`mh ${mhDisplay.variable} ${mhText.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageEffects />
      <a href="#mh-main" className="mh-skip">
        Skip to content
      </a>

      <header className="mh-header">
        <div className="mh-wrap mh-header-row">
          <a href="#top" className="mh-logo" aria-label={`${brand.name}, top of page`}>
            <LogoMark />
            <span>
              Marigold House
              <small>Counseling</small>
            </span>
          </a>
          <nav aria-label="Main" className="mh-nav">
            {nav.map((n) => (
              <a key={n.label} href={n.href} aria-current={n.label === "Contact" ? "page" : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="mh-header-cta">
            <a href={brand.phoneHref} className="mh-phone">
              {brand.phone}
            </a>
            <a href="#form" className="mh-btn mh-btn-solid mh-btn-sm">
              Free consult
            </a>
          </div>
        </div>
      </header>

      <main id="mh-main">
        {/* ---------- Hero ---------- */}
        <section id="top" className="mh-hero" aria-labelledby="mh-h1">
          <div className="mh-wrap mh-hero-grid">
            <div className="mh-hero-copy">
              <p className="mh-eyebrow">Therapy in Asheville and online across North Carolina</p>
              <h1 id="mh-h1" className="mh-h1">
                Contact <em>Marigold House</em>
              </h1>
              <p className="mh-lede">
                The fastest way to start is the short form below or a call to {brand.phone}. Nadia, our client care
                coordinator, gets back to you within one business day and sets up a free 15-minute consult.
              </p>
              <ul className="mh-facts">
                {heroFacts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <nav aria-label="On this page" className="mh-jump">
                <a href="#next">What happens next</a>
                <a href="#unsure">Not sure what you need?</a>
                <a href="#faq">FAQ</a>
              </nav>
            </div>

            <aside className="mh-hero-card" aria-label="Who you'll talk to">
              <figure className="mh-portrait">
                {/* Stock photo (Unsplash License), hotlinked per Unsplash guidelines. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${brand.coordinator.photo}?w=720&h=780&fit=crop&crop=faces&q=70&auto=format`}
                  srcSet={`${brand.coordinator.photo}?w=480&h=520&fit=crop&crop=faces&q=70&auto=format 480w, ${brand.coordinator.photo}?w=720&h=780&fit=crop&crop=faces&q=70&auto=format 720w`}
                  sizes="(max-width: 900px) 92vw, 460px"
                  alt={`${brand.coordinator.name}, our client care coordinator, smiling in the office`}
                  width={720}
                  height={780}
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption>
                  Stock photo by{" "}
                  <a href={brand.coordinator.creditUrl} target="_blank" rel="noopener noreferrer">
                    {brand.coordinator.credit}
                  </a>
                </figcaption>
              </figure>
              <div className="mh-hero-card-body">
                <p className="mh-hero-card-name">
                  {brand.coordinator.name}
                  <small>{brand.coordinator.role}</small>
                </p>
                <p>&ldquo;I&rsquo;ll check your insurance, answer your questions and find you the right therapist.&rdquo;</p>
              </div>
              <ol className="mh-mini-steps" aria-label="Three steps to your first session">
                <li>
                  <span>1</span>Tell us about you
                </li>
                <li>
                  <span>2</span>Free call with Nadia
                </li>
                <li>
                  <span>3</span>Meet your therapist
                </li>
              </ol>
            </aside>
          </div>
        </section>

        {/* ---------- Form ---------- */}
        <section id="form" className="mh-section mh-form-section" aria-labelledby="mh-form-h">
          <div className="mh-wrap mh-form-grid">
            <div className="mh-form-card">
              <p className="mh-eyebrow">Step one</p>
              <h2 id="mh-form-h" className="mh-h2">
                Tell us a little about you
              </h2>
              <p className="mh-sub">
                It takes about three minutes. Only a first name and one way to reach you are required.
              </p>
              <ContactForm />
            </div>

            <aside className="mh-side" aria-label="Other ways to reach us">
              <div className="mh-side-card">
                <h2 className="mh-h3">Other ways to reach us</h2>
                <p className="mh-side-note">Sample details for a made-up practice. The number, email and address are not real.</p>
                <dl className="mh-dl">
                  <div>
                    <dt>Call</dt>
                    <dd>
                      <a href={brand.phoneHref}>{brand.phone}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Text</dt>
                    <dd>
                      <a href={brand.smsHref}>{brand.phone}</a>
                      <span>Scheduling only, please</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${brand.email}`}>{brand.email}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Office</dt>
                    <dd>
                      <address>
                        {brand.address.street}
                        <br />
                        {brand.address.locality}, {brand.address.region} {brand.address.postalCode}
                      </address>
                      <span>Street parking and the Rankin Ave deck, one block away</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Hours</dt>
                    <dd>{brand.hoursText}</dd>
                  </div>
                </dl>
              </div>
              <div className="mh-crisis" role="note">
                <strong>Need help right now?</strong>
                <p>
                  We can&rsquo;t answer urgent messages. Call or text <a href="tel:988">988</a> any time, or call 911.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* ---------- Next steps ---------- */}
        <section id="next" className="mh-section" aria-labelledby="mh-next-h">
          <div className="mh-wrap">
            <div className="mh-section-head" data-reveal>
              <p className="mh-eyebrow">The process</p>
              <h2 id="mh-next-h" className="mh-h2">
                What happens after you reach out?
              </h2>
              <p className="mh-answer">
                Nadia calls you within one business day for a free 15-minute consult. Most people have their first
                session within a week of that call.
              </p>
            </div>
            <div data-reveal>
              <StepTabs />
            </div>
          </div>
        </section>

        {/* ---------- Not sure ---------- */}
        <section id="unsure" className="mh-section mh-section-oat" aria-labelledby="mh-unsure-h">
          <div className="mh-wrap">
            <div className="mh-section-head" data-reveal>
              <p className="mh-eyebrow">Finding your fit</p>
              <h2 id="mh-unsure-h" className="mh-h2">
                Not sure what kind of therapy you need?
              </h2>
              <p className="mh-answer">
                You don&rsquo;t have to know. Tell us how things feel and we match you with a therapist during your
                free consult.
              </p>
            </div>
            <div data-reveal>
              <NeedPicker />
            </div>
          </div>
        </section>

        {/* ---------- Fit ---------- */}
        <section id="fit" className="mh-section" aria-labelledby="mh-fit-h">
          <div className="mh-wrap mh-fit-grid">
            <div data-reveal>
              <p className="mh-eyebrow">Who we see</p>
              <h2 id="mh-fit-h" className="mh-h2">
                Is Marigold House the right fit for you?
              </h2>
              <p className="mh-answer">
                Marigold House is a group of seven licensed therapists in downtown Asheville. We see teens, adults
                and couples in person and by video anywhere in North Carolina.
              </p>
              <ul className="mh-pills">
                {whoWeHelp.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div className="mh-map-card" data-reveal>
              <FakeMap />
              <div className="mh-map-body">
                <p className="mh-map-title">Downtown Asheville, off Broadway</p>
                <p>
                  {brand.address.street}, {brand.address.locality}, {brand.address.region} {brand.address.postalCode}
                </p>
                <p className="mh-map-remote">Video sessions anywhere in North Carolina</p>
                <a
                  className="mh-map-link"
                  href="https://www.google.com/maps/search/?api=1&query=48+Broadway+St+Asheville+NC+28801"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="mh-section" aria-labelledby="mh-faq-h">
          <div className="mh-wrap mh-faq-grid">
            <div className="mh-section-head mh-sticky" data-reveal>
              <p className="mh-eyebrow">FAQ</p>
              <h2 id="mh-faq-h" className="mh-h2">
                Questions about getting started
              </h2>
              <p className="mh-sub">Still wondering about something? Ask Nadia on your free call.</p>
              <a href="#form" className="mh-btn mh-btn-solid">
                Book a free consult
              </a>
            </div>
            <div className="mh-faq">
              {faqs.map((f, i) => (
                <details key={f.q} className="mh-faq-item" open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className="mh-plus" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="mh-close" aria-labelledby="mh-close-h">
          <div className="mh-wrap mh-close-inner" data-reveal>
            <h2 id="mh-close-h" className="mh-h2">
              Ready when you are.
            </h2>
            <p>A free 15-minute call with Nadia is the first step. You can stop there if it doesn&rsquo;t feel right.</p>
            <div className="mh-close-actions">
              <a href="#form" className="mh-btn mh-btn-gold">
                Send us a note
              </a>
              <a href={brand.phoneHref} className="mh-btn mh-btn-line">
                Call {brand.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mh-footer">
        <div className="mh-wrap mh-footer-grid">
          <div>
            <a href="#top" className="mh-logo mh-logo-light" aria-label={`${brand.name}, top of page`}>
              <LogoMark />
              <span>
                Marigold House
                <small>Counseling</small>
              </span>
            </a>
            <p className="mh-footer-tag">Licensed therapists for teens, adults and couples in Asheville, NC.</p>
          </div>
          <div>
            <h2 className="mh-footer-h">Visit</h2>
            <address>
              {brand.address.street}
              <br />
              {brand.address.locality}, {brand.address.region} {brand.address.postalCode}
            </address>
          </div>
          <div>
            <h2 className="mh-footer-h">Reach us</h2>
            <p>
              <a href={brand.phoneHref}>{brand.phone}</a>
              <br />
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </p>
          </div>
          <div>
            <h2 className="mh-footer-h">Hours</h2>
            <p>Mon to Thu, 8 am to 6 pm</p>
            <p>Fri, 8 am to 2 pm</p>
          </div>
        </div>
        <div className="mh-wrap mh-footer-base">
          <p>&copy; 2027 Marigold House Counseling. A sample practice for an LMR website example.</p>
          <p>
            In crisis? Call or text <a href="tel:988">988</a>.
          </p>
        </div>
      </footer>
    </div>
  );
}

function LogoMark() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" className="mh-logo-mark">
      <path d="M8 44V22a16 16 0 0 1 32 0v22Z" fill="var(--mh-plum)" />
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse
          key={i}
          cx="24"
          cy="17"
          rx="2.6"
          ry="6"
          fill="var(--mh-gold)"
          transform={`rotate(${i * 36} 24 25)`}
        />
      ))}
      <circle cx="24" cy="25" r="4" fill="var(--mh-clay)" />
    </svg>
  );
}

// Sample map in a standard web-map style. Street names are real downtown
// Asheville streets, but the layout is simplified and not to scale.
function FakeMap() {
  const street = (d: string, w = 9) => (
    <>
      <path d={d} stroke="#d9d4ca" strokeWidth={w + 2} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#fff" strokeWidth={w} fill="none" strokeLinecap="round" />
    </>
  );
  const label = (x: number, y: number, t: string, rot = 0, size = 11) => (
    <text
      x={x}
      y={y}
      transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
      fontSize={size}
      fill="#6b6b73"
      stroke="#f4f1ea"
      strokeWidth="3"
      paintOrder="stroke"
      fontFamily="var(--mh-sans)"
      fontWeight="600"
    >
      {t}
    </text>
  );
  return (
    <div className="mh-map" role="img" aria-label="Map of downtown Asheville with a pin on Broadway St, a block north of Pack Square Park">
      <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="600" height="340" fill="#f4f1ea" />
        {/* city blocks */}
        <g fill="#ebe7de">
          <rect x="20" y="20" width="150" height="88" rx="3" />
          <rect x="196" y="20" width="96" height="88" rx="3" />
          <rect x="318" y="20" width="120" height="88" rx="3" />
          <rect x="464" y="20" width="130" height="88" rx="3" />
          <rect x="20" y="134" width="150" height="70" rx="3" />
          <rect x="196" y="134" width="96" height="70" rx="3" />
          <rect x="464" y="134" width="130" height="70" rx="3" />
          <rect x="20" y="230" width="150" height="100" rx="3" />
          <rect x="196" y="230" width="96" height="100" rx="3" />
        </g>
        {/* park */}
        <rect x="318" y="134" width="120" height="70" rx="4" fill="#d6e6c8" />
        <circle cx="356" cy="166" r="7" fill="#c3dab0" />
        <circle cx="398" cy="178" r="9" fill="#c3dab0" />
        {/* river */}
        <path d="M600 250 C 520 262, 470 300, 430 340 L 600 340 Z" fill="#c9dcec" />
        {/* streets */}
        {street("M0 121 H600")}
        {street("M0 217 H600")}
        {street("M183 0 V340")}
        {street("M305 0 V340")}
        {street("M451 0 V250")}
        {/* interstate */}
        <path d="M0 300 C 160 300, 260 280, 330 250 S 470 238, 600 232" stroke="#e8c97a" strokeWidth="14" fill="none" />
        <path d="M0 300 C 160 300, 260 280, 330 250 S 470 238, 600 232" stroke="#f7e2a6" strokeWidth="10" fill="none" />
        <g>
          <rect x="90" y="288" width="34" height="18" rx="4" fill="#2f5aa8" />
          <text x="107" y="301" fontSize="11" fill="#fff" textAnchor="middle" fontFamily="var(--mh-sans)" fontWeight="700">
            240
          </text>
        </g>
        {label(30, 116, "Patton Ave")}
        {label(470, 116, "College St")}
        {label(30, 212, "Aston St")}
        {label(301, 104, "Broadway St", -90)}
        {label(179, 108, "Lexington Ave", -90)}
        {label(447, 100, "Spruce St", -90)}
        {label(334, 196, "Pack Square Park", 0, 10)}
        {label(520, 290, "French Broad", -14, 10)}
        {/* pin */}
        <g transform="translate(305 70)">
          <ellipse cx="0" cy="34" rx="9" ry="3" fill="rgba(0,0,0,.18)" />
          <path d="M0 34C-13 16-19 7-19-3a19 19 0 0 1 38 0c0 10-6 19-19 37Z" fill="#d9483b" />
          <circle cx="0" cy="-3" r="7" fill="#fff" />
        </g>
        <g transform="translate(328 54)">
          <rect width="168" height="40" rx="8" fill="#fff" stroke="#e0dbd1" />
          <text x="12" y="17" fontSize="12" fontWeight="700" fill="#2a2c37" fontFamily="var(--mh-sans)">
            Marigold House Counseling
          </text>
          <text x="12" y="31" fontSize="10.5" fill="#6b6b73" fontFamily="var(--mh-sans)">
            48 Broadway St, Suite 210
          </text>
        </g>
      </svg>
      <div className="mh-map-zoom" aria-hidden="true">
        <span>+</span>
        <span>&minus;</span>
      </div>
      <span className="mh-map-credit" aria-hidden="true">Sample map, not to scale</span>
    </div>
  );
}
