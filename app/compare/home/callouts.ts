// Numbered notes for the Empowered Therapy homepage before and after.
// beforeY / beforeX: pin position on the "before" screenshot, as a % of its height / width.
// afterId: the section id on /empowered that shows the change.

export type Callout = {
  title: string;
  before: string;
  after: string;
  tag: "AEO" | "Design" | "Access";
  beforeY: number;
  beforeX: number;
  afterId: string;
};

export const callouts: Callout[] = [
  {
    title: "A headline that says what you do",
    tag: "AEO",
    before: "The H1 is only the practice name, and the browser title repeats it: \"Empowered Therapy - Empowered Therapy\".",
    after: "The H1 opens with \"Trauma-informed therapy in Chicago\", the words people type into Google and ask AI tools.",
    beforeY: 3.4,
    beforeX: 74,
    afterId: "top",
  },
  {
    title: "Services matched to how people feel",
    tag: "Design",
    before: "One paragraph lists anxiety, depression, women's issues, life changes and relationship concerns next to a stock photo.",
    after: "Visitors tap what's going on and get a matched answer with services. Every answer is real text on the page, so search engines can read all seven.",
    beforeY: 19.2,
    beforeX: 16,
    afterId: "services",
  },
  {
    title: "Specialties explained, not just named",
    tag: "AEO",
    before: "Art therapy, EMDR, IFS and Dance Movement Therapy share one sentence.",
    after: "A question heading (\"What kinds of therapy does Empowered offer?\") with a card for each specialty, a plain one-line answer and a small hands-on demo.",
    beforeY: 28.4,
    beforeX: 50,
    afterId: "specialties",
  },
  {
    title: "One clear path, marked up as steps",
    tag: "AEO",
    before: "Two separate process sections (five steps, then three steps) say almost the same thing in small text.",
    after: "One five-step tracker you can tap through, with HowTo schema so answer engines can lift the steps.",
    beforeY: 61.6,
    beforeX: 12,
    afterId: "journey",
  },
  {
    title: "Insurance answered up front",
    tag: "AEO",
    before: "Accepted plans sit in small print inside the Start the Process band.",
    after: "\"Does Empowered Therapy take insurance?\" gets a direct answer in Quick answers, and each plan shows as a label next to the call button.",
    beforeY: 73.6,
    beforeX: 86,
    afterId: "start",
  },
  {
    title: "FAQs and practice details in schema",
    tag: "AEO",
    before: "9 questions in accordions with no FAQ schema. The page only carries generic WebPage, WebSite and Organization markup.",
    after: "10 questions marked up as FAQPage, plus MedicalClinic schema with address, phone, founder, specialties, insurance and service area.",
    beforeY: 77.4,
    beforeX: 12,
    afterId: "faq",
  },
  {
    title: "Easier to use for everyone",
    tag: "Access",
    before: "Pinch-zoom is turned off on phones, 4 of 9 images have no alt text, and white text sits on a moving video.",
    after: "Zoom works, decorative art is hidden from screen readers, every motion turns off for people who ask for less motion, and text sits on calm backgrounds.",
    beforeY: 8,
    beforeX: 82,
    afterId: "top",
  },
  {
    title: "Telehealth reach where people look for it",
    tag: "AEO",
    before: "The states served by video (Illinois, Michigan, Ohio, Vermont, Minnesota and PsyPact states) appear only in the footer.",
    after: "The same states are in the FAQ, in Quick answers and in the schema's service area.",
    beforeY: 91.7,
    beforeX: 70,
    afterId: "faq",
  },
];
