// Numbered notes for /compare/blog. `before` / `after` are CSS selectors for the
// spot each note points to in that version; leave one out when the version has nothing to point at.

export type Callout = {
  n: number;
  group: "guide" | "extra";
  title: string;
  beforeText: string;
  afterText: string;
  before?: string;
  after?: string;
  schema?: boolean;
};

export const groups = {
  guide: "In our current guide format",
  extra: "The AEO step above",
};

export const callouts: Callout[] = [
  {
    n: 1,
    group: "guide",
    title: "Author with credentials and reading time",
    beforeText: "Posted by admin. No name, license or reading time.",
    afterText: "Written by Rosa Delgado, LCPC, PMH-C, with the updated date and a 13 minute reading time.",
    before: ".ob-byline",
    after: ".sb-meta",
  },
  {
    n: 2,
    group: "guide",
    title: "Key takeaways box",
    beforeText: "None. Readers scroll to find the point.",
    afterText: "Seven takeaways in one box near the top, open with a tap.",
    after: ".sb-tldr",
  },
  {
    n: 3,
    group: "guide",
    title: "Table of contents",
    beforeText: "None.",
    afterText: "Every section linked up front, and in a sticky rail on wide screens.",
    after: ".sb-toc-inline",
  },
  {
    n: 4,
    group: "guide",
    title: "Question headings",
    beforeText: "Headings like \"Signs\" and \"Treatment\" that no one types into a search bar.",
    afterText: "Each H2 is a question a parent would ask Google or an AI assistant.",
    before: ".ob-h2",
    after: ".sb-content section h2",
  },
  {
    n: 5,
    group: "guide",
    title: "A self-check",
    beforeText: "A plain bullet list of symptoms.",
    afterText: "A tap-through check-in that says when to reach out, with crisis lines next to it.",
    after: ".sb-check",
  },
  {
    n: 6,
    group: "guide",
    title: "Data with sources",
    beforeText: "\"Studies show\" with no study named.",
    afterText: "Stat cards from a 2026 study of 13,000 women, with the citation under them.",
    before: ".ob-stat",
    after: ".sb-viz",
  },
  {
    n: 7,
    group: "guide",
    title: "FAQ section",
    beforeText: "None.",
    afterText: "Six common questions with short answers, also marked up as FAQ schema.",
    after: ".sb-faq",
  },
  {
    n: 8,
    group: "guide",
    title: "Calls to action in the post",
    beforeText: "One \"Call us today!\" line at the very end.",
    afterText: "A booking block written for new parents, plus a consult button that stays in the header as you read.",
    before: ".ob-cta",
    after: "div.sb-block.sb-center",
  },
  {
    n: 9,
    group: "extra",
    title: "A short answer under every heading",
    beforeText: "The difference between baby blues and depression is buried in paragraph four.",
    afterText: "A 40 to 60 word answer sits right under each question. This is the part Google and AI tools quote.",
    before: ".ob-buried",
    after: ".sb-answer",
  },
  {
    n: 10,
    group: "extra",
    title: "Clinically reviewed by",
    beforeText: "No reviewer and no license shown anywhere.",
    afterText: "Reviewed by Imani Brooks, PsyD, named at the top with both bios at the end.",
    after: ".sb-people",
  },
  {
    n: 11,
    group: "extra",
    title: "Sources box",
    beforeText: "No sources.",
    afterText: "Four linked sources, including the journal article and the federal hotline page.",
    after: ".sb-sources",
  },
  {
    n: 12,
    group: "extra",
    title: "One H1 and dates that agree",
    beforeText: "Two H1s (the site name and the title). A 2019 post date and a 2021 \"last updated\" line in the footer.",
    afterText: "One H1, and the updated date on the page matches the date in the schema.",
    before: ".ob-site-title",
    after: ".sb-hero h1",
  },
  {
    n: 13,
    group: "extra",
    title: "Article and FAQ schema",
    beforeText: "No structured data at all.",
    afterText: "MedicalWebPage, BlogPosting with citations, FAQPage, BreadcrumbList and Person markup for the author and reviewer. It lives in the code, so open it below.",
    schema: true,
  },
  {
    n: 14,
    group: "extra",
    title: "Local details and how to start",
    beforeText: "Portland is mentioned once. Nothing on insurance, telehealth or what happens when you call.",
    afterText: "MaineCare, telehealth across Maine, the Old Port office, babies welcome, and evening slots, inside a barrier picker.",
    before: ".ob-local",
    after: ".sb-pick",
  },
];
