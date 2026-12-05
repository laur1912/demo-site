import { insurance, routes } from "./brand";
import { answerBox, faqs, toc } from "./aeo/content";

// Copy and numbers for the comparison page itself (LMR-facing, not the practice).

export const versions = [
  {
    key: "before",
    n: "01",
    label: "Before",
    href: routes.before,
    url: "twolarkscounselinggroup.com/services/couples-therapy",
    line: "A 2019 theme page. Keyword-stuffed headings, insurance buried in one FAQ line.",
  },
  {
    key: "new-look",
    n: "02",
    label: "New look",
    href: routes.newLook,
    url: "twolarks.com/couples-therapy",
    line: "The rebrand on its own. Looks current, says about as much as before.",
  },
  {
    key: "aeo",
    n: "03",
    label: "New look + AEO",
    href: routes.aeo,
    url: "twolarks.com/couples-therapy",
    line: "Same brand, built so Google and AI tools can find and quote each answer.",
  },
] as const;

export type VersionKey = (typeof versions)[number]["key"];

// [label, before, new look, new look + AEO]
export const scorecard: [string, string, string, string][] = [
  ["Pages chasing “couples counseling Columbus”", "3", "3", "1"],
  ["Question headings with a direct answer", "0", "0", String(toc.length - 2)],
  ["FAQs (with FAQPage schema)", "3 (no)", "4 (no)", `${faqs.length} (yes)`],
  ["Insurance plans named as text", "0", "10 in a ticker", `${insurance.length}, searchable`],
  ["Clinician review and sources", "No", "No", "Yes"],
  ["Structured data types", "0", "0", "8"],
];

export const oldPages = [
  {
    slug: "/services/couples-therapy",
    title: "Couples Counseling | Two Larks Counseling Group",
    h1: "Couples Therapy",
    words: 310,
    targets: ["couples therapy columbus", "couples counseling"],
    kept: "Became the one page. Same URL, so its links and history carry over.",
    main: true,
  },
  {
    slug: "/marriage-counseling-columbus-ohio",
    title: "Marriage Counseling Columbus Ohio | Marriage Counselor",
    h1: "Marriage Counseling Columbus Ohio",
    words: 240,
    targets: ["marriage counseling columbus", "couples counseling columbus"],
    kept: "Its one useful line, that couples therapy and marriage counseling are the same service, now opens “What is couples therapy?”",
  },
  {
    slug: "/couples-counselor-near-me",
    title: "Couples Counselor Near Me | Columbus OH",
    h1: "Couples Counselor Near Me",
    words: 190,
    targets: ["couples counselor near me", "couples counseling columbus"],
    kept: "Its neighborhood list and hours moved into “Our Columbus office,” plus the address in schema.",
  },
];

export const callouts = [
  {
    id: "answer",
    pin: "3",
    title: "An answer box up top",
    why: "AI Overviews and chat tools lift a short, complete paragraph. This one names the service, the city, the insurance and the first step in three sentences.",
    before: "Every relationship goes through ups and downs. At Two Larks Counseling Group our couples counselors in Columbus Ohio are here to help you and your partner.",
    after: answerBox,
  },
  {
    id: "headings",
    pin: "4",
    title: "Answers under question headings",
    why: "Each H2 is a question people type, and the first sentence under it answers it. That's the sentence a search engine or AI tool quotes.",
    before: "Our Approach\nThe Gottman Method is a research based approach to couples therapy.",
    after: "How does couples therapy work?\nYou meet together with one therapist, usually weekly at first, and work on the cycle that keeps tripping you up.",
  },
  {
    id: "faq",
    pin: "7",
    title: "A real FAQ, marked up",
    why: `${faqs.length} questions pulled from the brief and from what ranking pages answer, including “only one partner?” and “what percentage stay together?” FAQPage schema tells crawlers exactly where each answer is.`,
    before: "Do you take insurance?\nWe accept most major insurance. Please call our office for details.",
    after: `Is couples therapy covered by insurance?\n${faqs[0].a}`,
  },
  {
    id: "insurance",
    pin: "5",
    title: "Every plan named, in text",
    why: "“Does [practice] take CareSource?” is a common question. A text list of all 24 plans, with a search box, answers it for people and for AI tools.",
    before: "We accept most major insurance.",
    after: `In network with ${insurance.length} plans: ${insurance.slice(0, 6).map((i) => i.name).join(", ")} and ${insurance.length - 6} more.`,
  },
  {
    id: "merged",
    pin: "6",
    title: "Duplicate pages merged in",
    why: "Three thin pages split the same search three ways. One strong page with 301 redirects from the other two gets all the signals and all the content.",
    before: "3 pages, 190 to 310 words each, all aiming at “couples counseling Columbus.”",
    after: "1 page, about 2,100 words, with the old pages' best parts and redirects pointing to it.",
  },
  {
    id: "schema",
    pin: "8 types",
    title: "Schema that ties it together",
    why: "One JSON-LD graph links the page, the practice, its address and hours, the service and price, each therapist, the reviewer and the FAQ.",
    before: "No structured data.",
    after: "MedicalWebPage · MedicalClinic · Service · Person (×4) · FAQPage · BreadcrumbList · OpeningHours · SpeakableSpecification",
  },
  {
    id: "reviewer",
    pin: "2 · 8",
    title: "Clinically reviewed, with sources",
    why: "Health answers get weighed by who stands behind them. A named, licensed reviewer, a review date and linked sources give AI tools a reason to trust and cite the page.",
    before: "No author, no date, no sources.",
    after: "Clinically reviewed by Renata Okafor, LIMFT · Updated December 1, 2026 · Sources: Gottman Institute, ICEEFT, AAMFT",
  },
] as const;
