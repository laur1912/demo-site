// Shape of a Saltbox Journal article. Every post is plain data in its own file;
// the renderer in app/blog/[slug]/page.tsx turns it into the full article layout.
//
// Inline text supports two bits of markup:
//   **bold**            -> <strong>
//   [label](https://..) -> link (external links open in a new tab)

export type AuthorKey = "imani" | "rosa" | "theo";

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "note"; label?: string; text: string }
  | { type: "crisis"; text: string }
  | { type: "stats"; title: string; sub?: string; items: { value: string; unit?: string; label: string }[]; source?: string }
  | { type: "bars"; title: string; sub?: string; items: { label: string; value: number; display: string }[]; source?: string }
  | { type: "cards"; items: { title: string; text: string }[] }
  | { type: "compare"; left: { title: string; items: string[] }; right: { title: string; items: string[] } }
  | { type: "tabs"; id: string; items: { label: string; body: string[] }[] }
  | { type: "myth"; title: string; problem: string; fix: string; problemLabel?: string; fixLabel?: string }
  | { type: "quiz"; title: string; hint?: string; questions: string[]; results: { min: number; title: string; text: string }[] }
  | { type: "check"; title: string; hint?: string; items: string[]; label: string; high: number; low: string; highMsg: string }
  | { type: "pick"; title: string; hint?: string; options: { label: string; out: string }[] }
  | { type: "pull"; quote: string; cite: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "cta"; title: string; text: string; button: string; href: string };

export type Section = {
  id: string; // anchor, e.g. "what-are-ai-companions"
  title: string; // phrase it as the question people type or ask out loud
  answer: string; // 40-60 word direct answer, shown first and quoted by AI tools
  blocks: Block[];
};

export type Source = {
  title: string;
  publisher: string;
  date: string; // as shown, e.g. "January 2026"
  url: string;
};

export type Post = {
  slug: string;
  title: string; // H1
  seoTitle: string; // <title>, keep under ~60 characters
  description: string; // meta description, ~150 characters
  category: string;
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  readMinutes: number;
  author: AuthorKey;
  reviewer: AuthorKey;
  art: "orbit" | "cradle" | "ripple"; // drawn fallback if there is no photo
  heroAlt: string;
  photo?: { src: string; credit: string; creditUrl: string }; // Unsplash image URL without size params
  summary: string; // one-sentence card blurb for the index
  intro: string[]; // paragraphs in the opening dark block
  takeaways: string[];
  sections: Section[];
  faqs: { q: string; a: string }[];
  sources: Source[];
  keywords: string[];
};
