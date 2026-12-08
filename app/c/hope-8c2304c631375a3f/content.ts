// HOPE Therapy Group: facts shared by both home page demos.
// Sources: hopetherapygroup.com home page, /hello-hope-mission-and-values and
// /start-individual-therapy-support-in-72-hours (December 2026).

export const BASE = "/c/hope-8c2304c631375a3f";
export const LIVE = "https://www.hopetherapygroup.com";
export const LOGO =
  "https://cdn.prod.website-files.com/63bd727c748fc09931c8dfe7/63bd76e171323e247ae63de7_Hope%20Therapy%20Logo%201.png";

export const contact = {
  phone: "(858) 333-6856",
  tel: "+18583336856",
  email: "admin@hopetherapygroup.com",
};

export const facts = [
  { big: "48", unit: "hours", label: "to be matched with a therapist, for most clients" },
  { big: "7", unit: "days", label: "to a first session, for most clients" },
  { big: "11", unit: "languages", label: "including Spanish" },
  { big: "4", unit: "offices", label: "in San Diego and Los Angeles, plus online statewide" },
];

export type ServiceKey = "me" | "couple" | "family" | "child";
export const services: {
  key: ServiceKey;
  who: string;
  name: string;
  href: string;
  short: string;
  body: string;
}[] = [
  {
    key: "me",
    who: "Me",
    name: "HOPE for Individuals",
    href: `${LIVE}/services/individual`,
    short: "Anxiety, depression, trauma, grief, burnout and more.",
    body: "One to one sessions in a safe, non-judgmental space. Your therapist works with you on what brought you in, from constant worry to grief to healing from trauma.",
  },
  {
    key: "couple",
    who: "Us",
    name: "HOPE for Couples",
    href: `${LIVE}/services/couples`,
    short: "Break the same old arguments and talk again.",
    body: "Together you name the cycle you keep getting stuck in, then build healthier ways to communicate, set boundaries and handle conflict, with goals the two of you set.",
  },
  {
    key: "family",
    who: "Our family",
    name: "HOPE for Families",
    href: `${LIVE}/services/families`,
    short: "Every member gets heard, including the quiet ones.",
    body: "Family is where we first learn how relationships work. Sessions look at the role each person plays, the strain between you and the strengths you already share.",
  },
  {
    key: "child",
    who: "My child",
    name: "HOPE for Children",
    href: `${LIVE}/services/children`,
    short: "Play, art and talk therapy for kids and teens.",
    body: "Based on age and need, sessions can include talk therapy, play therapy, expressive art therapy and psychoeducation, so your child has a safe place to work through big feelings.",
  },
];

export const journey = [
  {
    word: "Embrace",
    tail: "what is",
    title: "We start with where you are today",
    body: "Your first visit is an assessment. Your therapist learns what led you to therapy and a little of your history, so you can both see if the fit feels right. You always have a say in who your provider is.",
  },
  {
    word: "Discover",
    tail: "what is within",
    title: "You find the patterns and the strengths",
    body: "Together you look at the thoughts, habits and relationships shaping how you feel, and set goals in your own words.",
  },
  {
    word: "Heal",
    tail: "from what was",
    title: "You work through what has been weighing on you",
    body: "Trauma-informed care means you move at a pace that feels safe. Sessions focus on what is getting in the way of the life you want.",
  },
  {
    word: "Hope",
    tail: "for what is to come",
    title: "You leave with skills you keep",
    body: "Clients tell us they come away with tools for hard moments and a plan for moving forward, long after the last session.",
  },
];

export const plans = [
  "Aetna",
  "Blue Shield (Magellan)",
  "Blue Shield of CA (Commercial)",
  "Community Health Group",
  "Evernorth (formerly Cigna)",
  "Kaiser",
  "Lyra",
  "MHN",
  "Modern Health",
  "Optum (formerly UHC)",
  "TRICARE",
  "TriWest",
];

export const rates = [
  { who: "Licensed therapist", price: "$155" },
  { who: "Associate therapist", price: "$120" },
];

export const offices = [
  {
    region: "San Diego South",
    hood: "Eastlake",
    street: "900 Lane Ave., Ste 126",
    city: "Chula Vista",
    zip: "91914",
    map: "https://goo.gl/maps/5MUtkNEKJDYT8n6YA",
    // position on the stylized coast map, in % of the map box
    x: 66,
    y: 90,
  },
  {
    region: "San Diego Central",
    hood: "Clairemont",
    street: "5252 Balboa Ave., Ste 408",
    city: "San Diego",
    zip: "92117",
    map: "https://goo.gl/maps/oAmcd6bTdKJaJs858",
    x: 56,
    y: 77,
  },
  {
    region: "San Diego North",
    hood: "Rancho Bernardo",
    street: "16516 Bernardo Center Dr., Ste 330",
    city: "San Diego",
    zip: "92128",
    map: "https://maps.app.goo.gl/fZzcHDLqBiuydjnn6",
    x: 60,
    y: 66,
  },
  {
    region: "Los Angeles",
    hood: "Sherman Oaks",
    street: "13743 Ventura Blvd., Ste 350",
    city: "Sherman Oaks",
    zip: "91423",
    map: "https://maps.app.goo.gl/9eUnbVg7YXsky2oD8",
    x: 22,
    y: 14,
  },
];

export const reviews = [
  "Ana-Lisa is incredible. She is the only therapist that has made me feel heard and validated. I am so happy I found Hope Therapy Group and they matched me with her. It's very refreshing to have a great fit on the first visit.",
  "Thank you so much for not only responding to my emails, but also how QUICKLY your team responds! Most of the time, I usually don't even get a response, so it can usually be quite a discouraging experience.",
  "For the first time in my adult life, I have so much more self-compassion. I am forever grateful to my therapist at Hope Therapy.",
  "Kristen has helped me reduce my anxiety I've had for years by understanding it with a different perspective. She listens, provides support, and helps you come up with a plan at each session.",
  "It's ok to not be ok, and my HOPE therapist has been there for me the whole way.",
];

// Quick answers: shown on the page and published as FAQPage schema.
export const faqs: { q: string; a: string; tag: string }[] = [
  {
    tag: "Getting started",
    q: "How quickly can I start therapy at HOPE Therapy Group?",
    a: "Most clients are matched with a therapist within 48 hours and have their first session within 7 days. Fill out the appointment form or call the intake line at (858) 333-6856 to begin.",
  },
  {
    tag: "Insurance",
    q: "Does HOPE Therapy Group take insurance?",
    a: "Yes. HOPE is in network with Aetna, Blue Shield (Magellan), Blue Shield of CA, Community Health Group, Evernorth (Cigna), Kaiser, Lyra, MHN, Modern Health, Optum (UHC), TRICARE and TriWest, and offers out of network benefits for PPO plans. The intake team checks your benefits for you before the first appointment. Secondary insurance is not billed.",
  },
  {
    tag: "Cost",
    q: "How much does therapy cost without insurance?",
    a: "Self-pay sessions are $155 with a licensed therapist and $120 with an associate therapist. Fees are reviewed once a year.",
  },
  {
    tag: "Locations",
    q: "Where are HOPE Therapy Group's offices?",
    a: "HOPE has four offices: Eastlake in Chula Vista, Clairemont and Rancho Bernardo in San Diego, and Sherman Oaks in Los Angeles. Telehealth is available anywhere in California.",
  },
  {
    tag: "Online",
    q: "Can I do therapy online?",
    a: "Yes. You can meet with your therapist by video from home, from anywhere in California.",
  },
  {
    tag: "Language",
    q: "Can I have therapy in Spanish?",
    a: "Yes. HOPE therapists offer sessions in 11 languages, including Spanish. Tell the intake team your preferred language and they will match you with a therapist who speaks it.",
  },
  {
    tag: "Who we see",
    q: "Do you see couples, families and children?",
    a: "Yes. HOPE offers individual, couples, family and children's therapy. Children's sessions can include talk therapy, play therapy and expressive art therapy, depending on age and need.",
  },
  {
    tag: "First visit",
    q: "What happens at my first appointment?",
    a: "Your first visit is an assessment. Your therapist reviews what led you to therapy and gets to know your history. Before it, you receive intake forms through TherapyPortal, a secure, encrypted platform.",
  },
  {
    tag: "Getting started",
    q: "Can I walk in to schedule an appointment?",
    a: "No. The offices do not have front desk staff, so please book through the online form, the intake line at (858) 333-6856 or admin@hopetherapygroup.com.",
  },
  {
    tag: "Who we see",
    q: "What can therapy at HOPE help with?",
    a: "Common reasons include anxiety, depression, trauma, grief and loss, relationship strain, anger, addiction and LGBTQI concerns. If you do not see your concern listed, ask the intake team.",
  },
];

export function buildJsonLd() {
  const url = `${LIVE}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalOrganization", "LocalBusiness"],
        "@id": `${url}#org`,
        name: "HOPE Therapy Group",
        url,
        logo: LOGO,
        telephone: contact.tel,
        email: contact.email,
        description:
          "Trauma-informed therapy for individuals, couples, families and children in San Diego, Los Angeles and online across California.",
        slogan: "The belief that the future will be better than the present.",
        areaServed: { "@type": "State", name: "California" },
        knowsLanguage: ["en", "es"],
        medicalSpecialty: "Psychiatric",
        paymentAccepted: ["Insurance", ...plans, "Out of network PPO", "Self-pay"].join(", "),
        sameAs: [
          "https://www.facebook.com/HOPETherapyGroup/",
          "https://www.instagram.com/hopetherapygroup/",
          "https://www.linkedin.com/company/hopetherapygroup",
        ],
        availableService: services.map((s) => ({ "@type": "MedicalTherapy", name: s.name, url: s.href })),
        department: offices.map((o) => ({
          "@type": "MedicalClinic",
          name: `HOPE Therapy Group, ${o.hood}`,
          telephone: contact.tel,
          hasMap: o.map,
          address: {
            "@type": "PostalAddress",
            streetAddress: o.street,
            addressLocality: o.city,
            addressRegion: "CA",
            postalCode: o.zip,
            addressCountry: "US",
          },
        })),
      },
      {
        "@type": "WebPage",
        "@id": `${url}#home`,
        url,
        name: "HOPE Therapy Group | Therapy in San Diego, Los Angeles and Online in California",
        about: { "@id": `${url}#org` },
        isPartOf: { "@type": "WebSite", name: "HOPE Therapy Group", url },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".hope-answer"] },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "HowTo",
        name: "How to start therapy at HOPE Therapy Group",
        step: [
          { name: "Tell us what brings you in", text: "Fill out the appointment form or call the intake line." },
          { name: "Get matched", text: "The intake team matches you with a therapist who fits your needs, language and insurance, usually within 48 hours." },
          { name: "Complete intake forms", text: "You receive intake forms through TherapyPortal before your first visit." },
          { name: "Have your first session", text: "Most clients have a first session within 7 days, in person or online." },
        ].map((s, i) => ({ "@type": "HowToStep", position: i + 1, ...s })),
      },
    ],
  };
}
