import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { brand, people } from "./brand";
import { HeroImage } from "./components/HeroArt";
import { TopicFilter } from "./components/Interactive";
import { posts } from "./posts";

const description =
  "Plain-language articles on anxiety, relationships, parenting and the research behind therapy, written and clinically reviewed by Saltbox Counseling therapists in Portland, Maine.";

export const metadata: Metadata = {
  title: { absolute: "The Saltbox Journal: Mental Health Articles | Saltbox Counseling" },
  description,
  alternates: { canonical: "/blog" },
};

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  const blogUrl = `${site.url}/blog`;
  const [featured, ...rest] = posts;
  const topics = Array.from(new Set(posts.map((p) => p.category)));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${blogUrl}#blog`,
        url: blogUrl,
        name: brand.journal,
        description,
        publisher: { "@id": `${blogUrl}#practice` },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${blogUrl}/${p.slug}`,
          datePublished: p.published,
          dateModified: p.updated,
          author: { "@type": "Person", name: `${people[p.author].name}, ${people[p.author].credentials}` },
        })),
      },
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${blogUrl}#practice`,
        name: brand.name,
        telephone: brand.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: brand.street,
          addressLocality: brand.city,
          addressRegion: brand.region,
          postalCode: brand.zip,
          addressCountry: "US",
        },
        employee: Object.values(people).map((p) => ({
          "@type": "Person",
          "@id": `${blogUrl}#${p.key}`,
          name: p.name,
          honorificSuffix: p.credentials,
          jobTitle: p.role,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: brand.name, item: blogUrl },
          { "@type": "ListItem", position: 2, name: "Journal", item: blogUrl },
        ],
      },
    ],
  };

  return (
    <div className="sb-wrap sb-index">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="sb-index-hero">
        <p className="sb-kicker">{brand.journal}</p>
        <h1>Mental health reading from our Portland therapists</h1>
        <p className="sb-lede">
          Short, sourced articles on the questions clients bring to session. Every post opens with a direct answer, cites its
          research, and is reviewed by a licensed clinician before it goes up.
        </p>
      </header>

      <Link href={`/blog/${featured.slug}`} className="sb-featured">
        <HeroImage post={featured} label="" eager />
        <div>
          <span className="sb-kicker">Latest · {featured.category}</span>
          <h2>{featured.title}</h2>
          <p>{featured.summary}</p>
          <span className="sb-small">
            {people[featured.author].name}, {people[featured.author].credentials} · {fmt(featured.updated)} · {featured.readMinutes}{" "}
            min read
          </span>
        </div>
      </Link>

      <div className="sb-index-bar" id="topics">
        <h2>All articles</h2>
        <TopicFilter topics={topics} />
      </div>

      <div className="sb-post-grid">
        {[featured, ...rest].map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="sb-post-card" data-topic={p.category}>
            <HeroImage post={p} label="" />
            <span className="sb-kicker">{p.category}</span>
            <b>{p.title}</b>
            <span className="sb-card-sum">{p.summary}</span>
            <span className="sb-small">
              {people[p.author].name}, {people[p.author].credentials} · {p.readMinutes} min read
            </span>
          </Link>
        ))}
      </div>

      <section className="sb-team" id="therapists" aria-labelledby="therapists-h">
        <h2 id="therapists-h">Who writes the Journal</h2>
        <p>
          Every article is written by one of our licensed therapists and checked by a second before it publishes. We update posts
          when new research changes the answer.
        </p>
        <div className="sb-team-grid">
          {Object.values(people).map((p) => (
            <div className="sb-person" key={p.key}>
              <span className="sb-avatar" aria-hidden="true">
                {p.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <div>
                <b>
                  {p.name}, {p.credentials}
                </b>
                <span className="sb-small">{p.role}</span>
                <p>{p.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
