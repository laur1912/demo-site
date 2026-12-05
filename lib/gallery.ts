// The demo gallery: every example page, each with its own brand.
// Add a line here when a new example ships; the gallery bar and the index page
// at "/" both read from this list.

export type Example = {
  title: string; // what the page is, e.g. "Couples therapy page"
  brand: string; // the made-up or client brand the page uses
  href: string;
  note?: string;
  kind?: string; // "Service page", "Homepage", "Blog post" ...
  swatch?: string[]; // 2 or 3 brand colors shown on the gallery card
};

export const examples: Example[] = [
  {
    title: "Couples therapy page",
    brand: "Tidewater Therapy",
    href: "/services/couples-therapy",
    kind: "Service page",
    swatch: ["#16302A", "#E58448", "#F3EBDD"],
    note: "Service page for a made-up Bellingham, WA practice, with a side rail, FAQ and floating consult button.",
  },
  {
    title: "EMDR therapy page",
    brand: "Cairnline Therapy",
    href: "/services/trauma-emdr",
    kind: "Service page",
    swatch: ["#15201b", "#cdf564", "#f4efe4"],
    note: "Service page for a made-up Plano and Dallas practice.",
  },
  {
    title: "Homepage redesign",
    brand: "Empowered Therapy (Chicago)",
    href: "/empowered",
    kind: "Homepage",
    swatch: ["#1e4f57", "#38a399", "#dca57d"],
    note: "Playful homepage with a breathing orb, a feelings picker and hands-on specialty cards.",
  },
  {
    title: "Homepage before and after",
    brand: "Empowered Therapy (Chicago)",
    href: "/compare/home",
    kind: "Before and after",
    swatch: ["#061826", "#904c77", "#bfe6d2"],
    note: "The live homepage next to the redesign, with numbered notes on what changed for AEO.",
  },
  {
    title: "Therapy blog",
    brand: "Saltbox Counseling (Portland, ME)",
    href: "/blog",
    kind: "Blog",
    swatch: ["#13293d", "#a94a32", "#cfe4dc"],
    note: "Journal index plus sourced articles with answer-first sections, FAQ, quizzes and clinician review lines.",
  },
  {
    title: "Blog: before and after",
    brand: "Saltbox Counseling (Portland, ME)",
    href: "/compare/blog",
    kind: "Compare",
    swatch: ["#f4f4f4", "#3a6f8f", "#13293d"],
    note: "A typical older post next to the showcase post, with a toggle and 14 numbered notes on what the AEO version adds.",
  },
  {
    title: "Service page three ways",
    brand: "Two Larks Counseling (Columbus, OH)",
    href: "/compare/service",
    kind: "Compare",
    swatch: ["#3f1f2c", "#b8573a", "#ffd84d"],
    note: "One couples page for an insurance-friendly practice: dated original, rebrand only, and rebrand plus AEO, with a merge demo and before/after callouts.",
  },
  {
    title: "Contact page",
    brand: "Marigold House Counseling (Asheville, NC)",
    href: "/contact",
    kind: "Contact page",
    swatch: ["#2f2c63", "#e7a93c", "#e3ddf6"],
    note: "Contact page with a short intake form, step tabs, a therapy-fit picker and answer-first FAQ.",
  },
  {
    title: "Find a therapist page",
    brand: "Ferncroft Family Therapy (Minneapolis, MN)",
    href: "/team",
    kind: "Team directory",
    swatch: ["#4a2a52", "#f2a77c", "#fbf4ec"],
    note: "Filterable clinician directory for a made-up Twin Cities group practice, with quick-start buttons, bio pages and Person schema for every therapist.",
  },
];

export const gallery = {
  name: "LMR 2027 website examples",
  blurb:
    "Sample pages that show how LMR modernizes a therapy practice website for 2027, with a current design and copy set up for AEO so Google and AI tools can quote your answers.",
};
