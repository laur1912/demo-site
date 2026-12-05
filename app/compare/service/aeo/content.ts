import { clinicians, insurance, practice as p, reviewer, routes } from "../brand";

// Version 3 copy. Structure follows the Couples tab of LMR's page brief:
// question H2s with a direct answer in the first sentence, a "first session"
// section, "does it work" without made-up stats, a cost and insurance section,
// a local office block, and the competitor-gap FAQs (one partner attending,
// not only for couples in crisis).

export const updated = "2026-12-01";
export const pageUrl = new URL(routes.aeo, p.url).toString();

export const answerBox = `Couples therapy, also called marriage counseling, helps two partners see the pattern behind the fights that keep repeating, rebuild trust and talk without it turning into the same argument. Two Larks sees couples at our Columbus office on North High Street and by secure video anywhere in Ohio. We're in network with ${insurance.length} insurance plans, including Medicaid and Medicare, and the first step is a free 15-minute call.`;

export const quickFacts = [
  ["Insurance", `${insurance.length} plans in network`],
  ["Session length", "50 or 80 minutes"],
  ["Where", "Columbus office or video"],
  ["First step", "Free 15-minute call"],
] as const;

export const toc = [
  ["what", "What is couples therapy?"],
  ["signs", "Signs you need couples therapy"],
  ["help", "What we help couples with"],
  ["how", "How does couples therapy work?"],
  ["first", "What happens in the first session?"],
  ["repair", "Repair without forced reconciliation"],
  ["work", "Does couples therapy work?"],
  ["insurance", "Does insurance cover couples therapy?"],
  ["team", "Who you'll see"],
  ["office", "Our Columbus office"],
  ["faq", "Couples therapy FAQ"],
] as const;

export const signs = [
  "You have the same argument every few weeks and it never ends with a real fix.",
  "One of you pushes to talk and the other shuts down or leaves the room.",
  "Trust broke because of an affair, a secret or money, and you can't get past it on your own.",
  "You feel more like roommates or co-parents than partners.",
  "A big change is coming, like a baby, a move or retirement, and you want to go into it on the same page.",
  "One of you has started to wonder out loud whether to stay.",
];

export const helpWith = [
  ["Communication and conflict", "Fights that loop, go cold or get loud."],
  ["Infidelity and trust", "Affairs, emotional affairs and hidden spending."],
  ["Intimacy and sex", "Mismatched desire and distance that has set in over years."],
  ["Parenting and blended families", "Different rules, stepkids and co-parenting with an ex."],
  ["Life transitions", "New baby, empty nest, job loss, illness or a move."],
  ["Deciding whether to stay", "Discernment counseling when one partner is leaning out."],
] as const;

export const methods = [
  ["Emotionally Focused Therapy (EFT)", "EFT helps you spot the cycle you fall into, for example one partner pursuing and the other withdrawing, and the hurt underneath it. Once you can name the cycle, you can step out of it together."],
  ["Gottman Method", "The Gottman Method gives you concrete tools for softer starts to hard talks, repair attempts and handling problems that won't ever fully go away. Most couples start with a short assessment that shows where the friction sits."],
  ["Discernment counseling", "Discernment counseling is a short track, usually one to five sessions, for couples where one partner wants to work on it and the other is unsure. The goal is a clear decision about which way to go."],
] as const;

export const firstSession = [
  "You both come, in person or on video, for an 80-minute first visit.",
  "Each of you says what you hope changes and what worries you about being here.",
  "Your therapist asks how the current pattern started and what you've already tried.",
  "You leave with a short plan: how often to meet, what to watch for, and one thing to try that week.",
];

export const working = [
  "Fights that cool down faster and end with a repair.",
  "Each partner can describe the other's side in a way that feels fair.",
  "Hard topics like money or sex get talked about instead of avoided.",
  "More small moments of turning toward each other during the week.",
];

export const costRows = [
  ["With in-network insurance", "Your usual behavioral health copay or coinsurance, after any deductible"],
  ["Medicaid plans", "Usually $0"],
  ["Self-pay, 50 minutes", `$${p.selfPay}`],
  ["Self-pay, 80 minutes", `$${Math.round(p.selfPay * 1.6)}`],
  ["Free consult call", "$0, 15 minutes"],
] as const;

export const faqs = [
  {
    q: "Is couples therapy covered by insurance?",
    a: `Often, yes. Plans usually cover couples sessions when they're part of treating one partner's diagnosed condition, such as depression, anxiety or trauma, and we bill them as family psychotherapy (CPT 90847). Two Larks is in network with ${insurance.length} plans and checks your benefits before the first visit, so you know your copay up front.`,
  },
  {
    q: "How much does couples therapy cost in Columbus?",
    a: `With in-network insurance you pay your plan's usual behavioral health copay or coinsurance. Most Ohio Medicaid members pay nothing. If you'd rather not use insurance, our self-pay rate is $${p.selfPay} for a 50-minute session.`,
  },
  {
    q: "Can couples therapy help if only one partner attends?",
    a: "Yes. One partner can start alone, and changing your own side of the pattern often shifts how the whole relationship feels. Many partners join a few weeks later once they see it isn't about blame.",
  },
  {
    q: "Is couples therapy only for couples in crisis?",
    a: "No. Plenty of couples come for a communication tune-up, before marriage, or ahead of a big change like a new baby or a move. Starting before things get bad usually means fewer sessions.",
  },
  {
    q: "What percentage of couples stay together after couples therapy?",
    a: "There's no single reliable number, because studies measure success in different ways. Research on structured approaches like Emotionally Focused Therapy shows most couples report real improvement, especially when they start before a pattern has gone on for years.",
  },
  {
    q: "Do you take sides?",
    a: "No. Your therapist's client is the relationship, so they'll point out what each of you does that keeps the cycle going. Both partners should leave sessions feeling heard, even when it's uncomfortable.",
  },
  {
    q: "How long does couples therapy take?",
    a: "Many couples meet weekly for 12 to 20 sessions, then space visits out. Couples dealing with an affair or years of distance often need longer, and premarital work can be as short as six sessions.",
  },
  {
    q: "Can we do couples therapy online if we live in different parts of Ohio?",
    a: "Yes. Each partner can join the video session from a different place, as long as both of you are physically in Ohio during the session.",
  },
  {
    q: "Can couples therapy help if we're already talking about divorce?",
    a: "It can. Discernment counseling is built for that moment, when one partner wants to repair and the other is leaning out. It helps you decide on a direction with less regret either way.",
  },
];

export const sources = [
  ["Gottman Institute, research overview", "https://www.gottman.com/about/research/"],
  ["ICEEFT, about Emotionally Focused Therapy", "https://iceeft.com/what-is-eft/"],
  ["American Association for Marriage and Family Therapy", "https://www.aamft.org/"],
] as const;

const businessId = `${pageUrl}#practice`;

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: "Couples Therapy & Marriage Counseling in Columbus, OH",
      description: answerBox,
      dateModified: updated,
      lastReviewed: updated,
      reviewedBy: { "@id": `${pageUrl}#reviewer` },
      about: { "@id": `${pageUrl}#service` },
      mainEntity: { "@id": `${pageUrl}#faq` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#answer"] },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: p.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${p.url}/services` },
        { "@type": "ListItem", position: 3, name: "Couples therapy", item: pageUrl },
      ],
    },
    {
      "@type": ["MedicalClinic", "LocalBusiness"],
      "@id": businessId,
      name: p.name,
      telephone: p.phone,
      url: p.url,
      address: {
        "@type": "PostalAddress",
        streetAddress: p.street,
        addressLocality: p.city,
        addressRegion: p.region,
        postalCode: p.postal,
        addressCountry: "US",
      },
      areaServed: [{ "@type": "City", name: "Columbus" }, { "@type": "State", name: "Ohio" }],
      openingHoursSpecification: p.hoursSpec.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
      medicalSpecialty: "Psychiatric",
      healthPlanNetworkId: insurance.map((i) => i.name),
      isAcceptingNewPatients: true,
      employee: clinicians.map((c) => ({ "@id": `${pageUrl}#${c.id}` })),
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Couples therapy and marriage counseling",
      serviceType: "Couples therapy",
      provider: { "@id": businessId },
      areaServed: { "@type": "State", name: "Ohio" },
      availableChannel: [
        { "@type": "ServiceChannel", name: "In person", serviceLocation: { "@id": businessId } },
        { "@type": "ServiceChannel", name: "Secure video" },
      ],
      offers: {
        "@type": "Offer",
        price: p.selfPay,
        priceCurrency: "USD",
        description: "Self-pay rate for a 50-minute session. In-network insurance copays vary by plan.",
      },
    },
    ...clinicians.map((c) => ({
      "@type": "Person",
      "@id": `${pageUrl}#${c.id}`,
      name: `${c.name}, ${c.creds}`,
      jobTitle: c.role,
      worksFor: { "@id": businessId },
      knowsAbout: c.methods.split(", "),
    })),
    {
      "@type": "Person",
      "@id": `${pageUrl}#reviewer`,
      name: `${reviewer.name}, ${reviewer.creds}`,
      sameAs: `${pageUrl}#${reviewer.id}`,
      jobTitle: "Licensed Independent Marriage and Family Therapist",
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};
