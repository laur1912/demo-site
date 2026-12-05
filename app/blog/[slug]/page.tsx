import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { people } from "../brand";
import { ArticleView } from "../components/ArticleView";
import { ArticleEffects } from "../components/Interactive";
import { articleJsonLd } from "../components/schema";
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

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post)) }} />
      <ArticleEffects />
      <ArticleView post={post} />
    </>
  );
}
