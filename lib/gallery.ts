// The demo gallery: every example page, each with its own brand.
// Add a line here when a new example ships; the gallery bar and the index page
// at "/" both read from this list.

export type Example = {
  title: string; // what the page is, e.g. "Couples therapy page"
  brand: string; // the made-up or client brand the page uses
  href: string;
  note?: string;
};

export const examples: Example[] = [
  {
    title: "Couples therapy page",
    brand: "Tidewater Therapy",
    href: "/services/couples-therapy",
    note: "Service page for a made-up Bellingham, WA practice, with a side rail, FAQ and floating consult button.",
  },
  {
    title: "EMDR therapy page",
    brand: "Cairnline Therapy",
    href: "/services/trauma-emdr",
    note: "Service page for a made-up Plano and Dallas practice.",
  },
  {
    title: "Homepage redesign",
    brand: "Empowered Therapy (Chicago)",
    href: "/empowered",
    note: "Playful homepage with a breathing orb, a feelings picker and hands-on specialty cards.",
  },
  {
    title: "Therapy blog",
    brand: "Saltbox Counseling (Portland, ME)",
    href: "/blog",
    note: "Journal index plus sourced articles with answer-first sections, FAQ, quizzes and clinician review lines.",
  },
];

export const gallery = {
  name: "LMR 2027 website examples",
  blurb:
    "Pages rebuilt the way we'd modernize your site for 2027: a current design, and copy set up for AEO so Google and AI tools can quote your answers. Each example uses a different practice's brand.",
};
