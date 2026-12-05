import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { brand, people } from "../brand";
import { Blocks } from "../components/Blocks";
import { HeroArt } from "../components/HeroArt";
import { ArticleEffects } from "../components/Interactive";
import { plain, Rich } from "../components/Rich";
import { getPost, posts } from "../posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: `${people[post.author].name}, ${people[post.author].credentials}` }],
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.published,
      modifiedTime: post.updated,
      section: post.category,
    },
  };
}

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const author = people[post.author];
  const reviewer = people[post.reviewer];
  const url = `${site.url}/blog/${post.slug}`;
  const blogUrl = `${site.url}/blog`;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const personLd = (p: typeof author) => ({
    "@type": "Person",
    "@id": `${blogUrl}#${p.key}`,
    name: p.name,
    honorificSuffix: p.credentials,
    jobTitle: p.role,
    description: p.bio,
    knowsAbout: p.knowsAbout,
    worksFor: { "@id": `${blogUrl}#practice` },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#page`,
        url,
        name: post.title,
        description: post.description,
        inLanguage: "en-US",
        lastReviewed: post.updated,
        reviewedBy: { "@id": `${blogUrl}#${reviewer.key}` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#article` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".sb-answer"] },
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        datePublished: post.published,
        dateModified: post.updated,
        timeRequired: `PT${post.readMinutes}M`,
        author: { "@id": `${blogUrl}#${author.key}` },
        publisher: { "@id": `${blogUrl}#practice` },
        isPartOf: { "@id": `${blogUrl}#blog` },
        mainEntityOfPage: { "@id": `${url}#page` },
        citation: post.sources.map((s) => ({
          "@type": "CreativeWork",
          name: s.title,
          url: s.url,
          publisher: { "@type": "Organization", name: s.publisher },
        })),
      },
      personLd(author),
      personLd(reviewer),
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${blogUrl}#practice`,
        name: brand.name,
        telephone: brand.phone,
        email: brand.email,
        medicalSpecialty: "Psychiatric",
        address: {
          "@type": "PostalAddress",
          streetAddress: brand.street,
          addressLocality: brand.city,
          addressRegion: brand.region,
          postalCode: brand.zip,
          addressCountry: "US",
        },
        areaServed: { "@type": "State", name: "Maine" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: brand.name, item: blogUrl },
          { "@type": "ListItem", position: 2, name: "Journal", item: blogUrl },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
        })),
      },
    ],
  };

  return (
    <article className="sb-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleEffects />

      <div className="sb-wrap">
        <nav aria-label="Breadcrumb" className="sb-crumbs">
          <ol>
            <li>
              <Link href="/blog">Journal</Link>
            </li>
            <li>
              <span>{post.category}</span>
            </li>
          </ol>
        </nav>

        <header className="sb-hero">
          <div>
            <p className="sb-kicker">{post.category}</p>
            <h1>{post.title}</h1>
            <ul className="sb-meta">
              <li>
                <span>Written by</span>
                <a href={`#about-${author.key}`}>
                  {author.name}, {author.credentials}
                </a>
              </li>
              <li>
                <span>Clinically reviewed by</span>
                <a href={`#about-${reviewer.key}`}>
                  {reviewer.name}, {reviewer.credentials}
                </a>
              </li>
              <li>
                <span>Updated</span>
                <time dateTime={post.updated}>{fmt(post.updated)}</time>
              </li>
              <li>
                <span>Reading time</span>
                {post.readMinutes} min
              </li>
            </ul>
          </div>
          <HeroArt kind={post.art} label={post.heroAlt} />
        </header>

        <div className="sb-body">
          <div className="sb-content">
            <div className="sb-block sb-intro">
              {post.intro.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
            </div>

            <details className="sb-block sb-center sb-tldr">
              <summary>
                <span className="sb-big">Key takeaways</span>
                <span className="sb-btn">Show the {post.takeaways.length} key takeaways</span>
              </summary>
              <ol>
                {post.takeaways.map((t) => (
                  <li key={t}>
                    <Rich text={t} />
                  </li>
                ))}
              </ol>
            </details>

            <h2 id="contents" className="sb-toc-h">
              In this article
            </h2>
            <ol className="sb-toc sb-toc-inline">
              {post.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
              <li>
                <a href="#faq">Frequently asked questions</a>
              </li>
            </ol>

            {post.sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                <div className="sb-answer">
                  <p>
                    <Rich text={s.answer} />
                  </p>
                </div>
                <Blocks blocks={s.blocks} />
              </section>
            ))}

            <section aria-labelledby="faq">
              <h2 id="faq">Frequently asked questions</h2>
              <div className="sb-faq">
                {post.faqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>
                      <Rich text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section aria-labelledby="sources" className="sb-sources">
              <h2 id="sources">Sources</h2>
              <ol>
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener">
                      {s.title}
                    </a>
                    . {s.publisher}, {s.date}.
                  </li>
                ))}
              </ol>
              <p className="sb-small">
                This article is written in our own words from the sources above, with added clinical context from our team. It is
                for education and does not replace care from a licensed professional.
              </p>
            </section>

            <section aria-label="About the authors" className="sb-people">
              {[author, reviewer].map((p, i) => (
                <div className="sb-person" key={p.key} id={`about-${p.key}`}>
                  <span className="sb-avatar" aria-hidden="true">
                    {p.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <div>
                    <span className="sb-person-role">{i === 0 ? "Written by" : "Clinically reviewed by"}</span>
                    <b>
                      {p.name}, {p.credentials}
                    </b>
                    <span className="sb-small">{p.role}</span>
                    <p>{p.bio}</p>
                  </div>
                </div>
              ))}
            </section>
          </div>

          <aside className="sb-rail" aria-label="On this page">
            <div className="sb-rail-inner">
              <p className="sb-rail-h">On this page</p>
              <ol className="sb-toc" data-toc="">
                {post.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.title}</a>
                  </li>
                ))}
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ol>
              <div className="sb-rail-cta">
                <p>Talk it through with someone who gets it.</p>
                <a href="#contact" className="sb-btn sb-btn-sm">
                  Book a free consult
                </a>
              </div>
            </div>
          </aside>
        </div>

        <section aria-labelledby="related" className="sb-related">
          <h2 id="related">Keep reading</h2>
          <div className="sb-post-grid">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="sb-post-card">
                <HeroArt kind={p.art} label="" />
                <span className="sb-kicker">{p.category}</span>
                <b>{p.title}</b>
                <span className="sb-small">{p.readMinutes} min read</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
