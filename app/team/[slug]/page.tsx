import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { basePath, brand, clinicians, getClinician, labelFor, reviewer } from "../data";
import { PhotoCredit, Portrait } from "../Portrait";
import { clinicNode, personId, personNode, teamUrl } from "../schema";

export function generateStaticParams() {
  return clinicians.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const c = getClinician((await params).slug);
  if (!c) return {};
  return {
    title: `${c.name}, ${c.credentials}`,
    description: c.summary,
    alternates: { canonical: `${basePath}/${c.slug}` },
    openGraph: { type: "profile", title: `${c.name}, ${c.credentials}`, description: c.summary },
  };
}

export default async function BioPage({ params }: PageProps<"/team/[slug]">) {
  const c = getClinician((await params).slug);
  if (!c) notFound();
  const url = `${teamUrl}/${c.slug}`;
  const offices = c.where.filter((w) => w !== "virtual").map((w) => brand.offices.find((o) => o.id === w)!);
  const others = clinicians.filter((x) => x.slug !== c.slug && x.focus.some((f) => c.focus.includes(f))).slice(0, 3);
  const isReviewer = c.slug === reviewer.slug;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: `${c.name}, ${c.credentials}`,
        description: c.summary,
        mainEntity: { "@id": personId(c) },
        lastReviewed: brand.reviewed,
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["#answer"] },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Our therapists", item: teamUrl },
            { "@type": "ListItem", position: 2, name: c.name, item: url },
          ],
        },
      },
      personNode(c),
      clinicNode,
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: c.qa.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  const facts: [string, React.ReactNode][] = [
    ["License", `${c.licenseType}. ${c.license}`],
    ["Openings", c.accepting === "yes" ? "Taking new clients" : "Waitlist, usually 3 to 5 weeks"],
    ["Sees", c.clients.map((x) => labelFor("clients", x).replace("Just me", "Adults").replace("Me and my partner", "Couples").replace("My teen (13+)", "Teens 13+")).join(", ")],
    [
      "Where",
      [...offices.map((o) => `${o.city} office`), ...(c.where.includes("virtual") ? ["Video anywhere in Minnesota"] : [])].join(", "),
    ],
    ["Fee", c.fee],
    ["Insurance", c.insurance.map((i) => labelFor("insurance", i)).join(", ")],
    ["Languages", c.languages.join(", ")],
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="fc-bio">
        <div className="fc-wrap">
          <nav className="fc-crumbs" aria-label="Breadcrumb">
            <Link href={basePath}>Our therapists</Link> / <span aria-current="page">{c.name}</span>
          </nav>
        </div>
        <header className="fc-wrap fc-bio-head">
          <div className="fc-bio-photo">
            <Portrait c={c} alt={`${c.name}, ${c.credentials}`} sizes="(max-width: 900px) 300px, 340px" eager />
            <span className={`fc-badge ${c.accepting === "yes" ? "is-open" : "is-wait"}`}>
              {c.accepting === "yes" ? "Taking new clients" : "Waitlist"}
            </span>
          </div>
          <p className="fc-photo-credit">
            <PhotoCredit c={c} />
          </p>
          <div>
            <p className="fc-eyebrow">{c.role}</p>
            <h1>
              {c.name}, <span className="fc-bio-cred">{c.credentials}</span>
            </h1>
            <p className="fc-cred">{c.pronouns}</p>
            <p id="answer" className="fc-answer">
              {c.summary}
            </p>
            <ul className="fc-tags">
              {c.focus.map((f) => (
                <li key={f}>
                  <Link href={`${basePath}?focus=${f}#directory`}>{labelFor("focus", f)}</Link>
                </li>
              ))}
            </ul>
            <div className="fc-hero-ctas">
              <a className="fc-btn" href="#consult">
                Book a free call with {c.first}
              </a>
              <a className="fc-btn-ghost" href={`tel:${brand.phoneHref}`}>
                {brand.phone}
              </a>
            </div>
          </div>
        </header>

        <div className="fc-wrap fc-bio-grid">
          <div className="fc-bio-main">
            <blockquote className="fc-quote">
              <p>{c.quote}</p>
            </blockquote>
            <h2>How {c.first} works</h2>
            {c.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <h2>Methods and training</h2>
            <ul className="fc-list">
              {c.approaches.map((a) => (
                <li key={a}>{a}</li>
              ))}
              {c.certifications.map((a) => (
                <li key={a}>{a}</li>
              ))}
              {c.education.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <h2>Questions people ask {c.first}</h2>
            <div className="fc-faq-list">
              {c.qa.map((f) => (
                <details key={f.q} open>
                  <summary>
                    <h3>{f.q}</h3>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            {!isReviewer && (
              <p className="fc-reviewed">
                Profile reviewed by <Link href={`${basePath}/${reviewer.slug}`}>{reviewer.name}, {reviewer.credentials}</Link>.
                Updated <time dateTime={brand.reviewed}>{brand.reviewedLabel}</time>.
              </p>
            )}
            {isReviewer && (
              <p className="fc-reviewed">
                {c.first} reviews the clinical content on this site, including our therapist bios and FAQ answers.
              </p>
            )}
          </div>
          <aside className="fc-facts" aria-label={`Quick facts about ${c.name}`}>
            <h2>Quick facts</h2>
            <dl>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <section className="fc-cta" id="consult" aria-labelledby="cta-h">
          <div className="fc-wrap fc-cta-inner">
            <div>
              <h2 id="cta-h">Talk with {c.first} for 15 minutes, free</h2>
              <p>
                {c.accepting === "yes"
                  ? `${c.first} has openings now. Call or email and we'll set up a short video call so you can ask questions before booking.`
                  : `${c.first} is on a waitlist right now. Call and we'll add you, or match you with someone who can start sooner.`}
              </p>
            </div>
            <div className="fc-cta-actions">
              <a className="fc-btn fc-btn-light" href={`tel:${brand.phoneHref}`}>
                Call {brand.phone}
              </a>
              <a
                className="fc-btn-ghost fc-btn-ghost-light"
                href={`mailto:${brand.email}?subject=${encodeURIComponent(`Free call with ${c.name}`)}`}
              >
                Email us
              </a>
            </div>
          </div>
        </section>

        {others.length > 0 && (
          <section className="fc-section fc-wrap" aria-labelledby="others-h">
            <h2 id="others-h">Others on the team who see similar concerns</h2>
            <ul className="fc-mini">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`${basePath}/${o.slug}`}>
                    <Portrait c={o} alt="" sizes="64px" />
                    <span>
                      <b>{o.name}</b>
                      <small>
                        {o.credentials} · {o.role}
                      </small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              <Link href={basePath} className="fc-card-cta">
                See all {clinicians.length} therapists <span aria-hidden="true">→</span>
              </Link>
            </p>
          </section>
        )}
      </article>
    </>
  );
}
