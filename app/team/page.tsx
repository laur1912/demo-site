import type { Metadata } from "next";
import { Directory } from "./Directory";
import { basePath, brand, clinicians, faqs, reviewer } from "./data";
import { Portrait } from "./Portrait";
import { clinicNode, personId, personNode, reviewerRef, teamUrl } from "./schema";

const openCount = clinicians.filter((c) => c.accepting === "yes").length;

const answer = `${brand.fullName} has ${clinicians.length} licensed therapists who treat anxiety, depression and stress around fertility, pregnancy, postpartum and early parenting. We see clients in person in Minneapolis and St. Paul and by video anywhere in Minnesota, and ${openCount} of us are taking new clients this month. Filter by what you need below, or book a free 15-minute call and our intake coordinator will match you.`;

export const metadata: Metadata = {
  title: { absolute: "Find a Perinatal & Postpartum Therapist in Minneapolis & St. Paul | Ferncroft" },
  description:
    "Browse 8 perinatal and family therapists in Minneapolis, St. Paul and online across Minnesota. Filter by postpartum, fertility, couples, insurance and evening hours.",
  alternates: { canonical: basePath },
  openGraph: {
    type: "website",
    siteName: brand.fullName,
    title: "Find a perinatal and family therapist in the Twin Cities",
    description: "Filter Ferncroft's therapists by focus, insurance, location and openings.",
    url: basePath,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${teamUrl}#page`,
      url: teamUrl,
      name: "Find a perinatal and family therapist in Minneapolis and St. Paul",
      description: answer,
      inLanguage: "en-US",
      isPartOf: { "@type": "WebSite", name: brand.fullName, url: teamUrl },
      about: { "@id": clinicNode["@id"] },
      mainEntity: { "@id": `${teamUrl}#list` },
      lastReviewed: brand.reviewed,
      reviewedBy: reviewerRef,
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: teamUrl },
          { "@type": "ListItem", position: 2, name: "Our therapists", item: teamUrl },
        ],
      },
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#answer"] },
    },
    clinicNode,
    {
      "@type": "ItemList",
      "@id": `${teamUrl}#list`,
      name: `${brand.name} therapists`,
      numberOfItems: clinicians.length,
      itemListElement: clinicians.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${teamUrl}/${c.slug}`,
        item: { "@id": personId(c) },
      })),
    },
    ...clinicians.map(personNode),
    {
      "@type": "FAQPage",
      "@id": `${teamUrl}#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const steps = [
  { n: "1", t: "Pick a therapist or ask us to", d: "Use the filters, or book a free call and tell our intake coordinator what's going on." },
  { n: "2", t: "Free 15-minute call", d: "Talk with the therapist (or our coordinator) about fit, fees and timing. No paperwork yet." },
  { n: "3", t: "First session within two weeks", d: "Most new clients start within 14 days. You'll get forms and an insurance check before you arrive." },
  { n: "4", t: "Switch any time", d: "If it doesn't feel right after a few sessions, we'll move you to someone else on the team." },
];

export default function TeamPage() {
  const faces = [0, 1, 2, 6, 4].map((i) => clinicians[i]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="fc-hero">
        <div className="fc-wrap fc-hero-grid">
          <div>
            <nav className="fc-crumbs" aria-label="Breadcrumb">
              <a href={basePath}>Home</a> / <span aria-current="page">Our therapists</span>
            </nav>
            <p className="fc-eyebrow">Our therapists</p>
            <h1>
              Find a perinatal and family therapist in <em>Minneapolis &amp; St. Paul</em>
            </h1>
            <p id="answer" className="fc-answer">
              {answer}
            </p>
            <p className="fc-reviewed">
              <span className="fc-reviewed-dot" aria-hidden="true" />
              Reviewed by <a href={`${basePath}/${reviewer.slug}`}>{reviewer.name}, {reviewer.credentials}</a>, clinical
              director. Updated <time dateTime={brand.reviewed}>{brand.reviewedLabel}</time>.
            </p>
            <div className="fc-hero-ctas">
              <a className="fc-btn" href="#directory">
                Browse therapists
              </a>
              <a className="fc-btn-ghost" href="#consult">
                Match me with someone
              </a>
            </div>
          </div>
          <div className="fc-hero-art" aria-hidden="true">
            {faces.map((c, i) => (
              <div key={c.slug} className={`fc-face fc-face-${i + 1}`}>
                <Portrait c={c} alt="" sizes="220px" eager={i < 2} />
              </div>
            ))}
            <div className="fc-hero-note">
              <b>{openCount} therapists</b> taking new clients
            </div>
          </div>
        </div>
        <dl className="fc-wrap fc-stats">
          <div>
            <dt>Therapists</dt>
            <dd>{clinicians.length}</dd>
          </div>
          <div>
            <dt>With perinatal certification (PMH-C)</dt>
            <dd>{clinicians.filter((c) => c.certifications.some((x) => x.includes("PMH-C"))).length}</dd>
          </div>
          <div>
            <dt>Insurance plans in network</dt>
            <dd>3</dd>
          </div>
          <div>
            <dt>Typical wait for a first session</dt>
            <dd>
              &lt;2 <small>weeks</small>
            </dd>
          </div>
        </dl>
      </section>

      <section className="fc-section fc-wrap" aria-labelledby="dir-h">
        <h2 id="dir-h" className="fc-sr">
          Therapist directory
        </h2>
        <Directory />
      </section>

      <section className="fc-band" aria-labelledby="how-h">
        <div className="fc-wrap">
          <p className="fc-eyebrow">How matching works</p>
          <h2 id="how-h">How do I start therapy at Ferncroft?</h2>
          <p className="fc-lede">
            Book a free 15-minute call, either with the therapist you picked or with our intake coordinator. Most people
            have a first session within two weeks.
          </p>
          <ol className="fc-steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="fc-step-n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fc-section fc-wrap fc-fees" id="fees" aria-labelledby="fees-h">
        <div>
          <p className="fc-eyebrow">Fees &amp; insurance</p>
          <h2 id="fees-h">How much does therapy at Ferncroft cost?</h2>
          <p className="fc-lede">
            Sessions are $110 to $240 depending on the therapist&apos;s license and experience. Most of our therapists are
            in network with Blue Cross MN, HealthPartners or Medica, and we can give you a superbill for out-of-network
            benefits.
          </p>
        </div>
        <table className="fc-table">
          <caption className="fc-sr">Session fees by license type</caption>
          <thead>
            <tr>
              <th scope="col">Therapist</th>
              <th scope="col">53-minute session</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Associate (LGSW)</th>
              <td>$110</td>
            </tr>
            <tr>
              <th scope="row">Licensed therapist (LMFT, LICSW, LPCC)</th>
              <td>$180 to $210</td>
            </tr>
            <tr>
              <th scope="row">Psychologist (LP)</th>
              <td>$240</td>
            </tr>
            <tr>
              <th scope="row">Reduced fee spots</th>
              <td>From $60, ask on your call</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="fc-section fc-wrap fc-faq" id="faq" aria-labelledby="faq-h">
        <div className="fc-faq-head">
          <p className="fc-eyebrow">Choosing a therapist</p>
          <h2 id="faq-h">Questions people ask before they pick someone</h2>
          <p className="fc-reviewed">
            Answers reviewed by {reviewer.name}, {reviewer.credentials}.
          </p>
        </div>
        <div className="fc-faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="fc-cta" id="consult" aria-labelledby="cta-h">
        <div className="fc-wrap fc-cta-inner">
          <div>
            <h2 id="cta-h">Rather have someone pick for you?</h2>
            <p>
              Our intake coordinator, Rosa, returns calls within two business days. Tell her what&apos;s going on and
              she&apos;ll suggest one or two therapists with openings that fit your schedule and insurance.
            </p>
          </div>
          <div className="fc-cta-actions">
            <a className="fc-btn fc-btn-light" href={`tel:${brand.phoneHref}`}>
              Call {brand.phone}
            </a>
            <a className="fc-btn-ghost fc-btn-ghost-light" href={`mailto:${brand.email}?subject=Free%2015-minute%20call`}>
              Email us instead
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
