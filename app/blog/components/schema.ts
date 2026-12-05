import { site } from "@/lib/site";
import { brand, people } from "../brand";
import type { Post } from "../posts/types";
import { plain } from "./Rich";

// Structured data for one article: MedicalWebPage + BlogPosting + FAQPage + BreadcrumbList.
export function articleJsonLd(post: Post) {
  const author = people[post.author];
  const reviewer = people[post.reviewer];
  const url = `${site.url}/blog/${post.slug}`;
  const blogUrl = `${site.url}/blog`;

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

  return jsonLd;
}
