// Facts for Anchor Health Counseling, taken from anchorhealthcounseling.com
// (home, services, team, OCD group and FAQ pages) on Dec 8, 2026.

export const anchor = {
  name: "Anchor Health Counseling",
  short: "Anchor Health",
  liveSite: "https://anchorhealthcounseling.com",
  phone: "(312) 471-9558",
  phoneHref: "tel:+13124719558",
  email: "info@anchorhealthcounseling.com",
  billingEmail: "billing@anchorhealthcounseling.com",
  instagram: "https://www.instagram.com/anchorhealth_",
  states: ["Illinois", "Colorado"],
  selfPay: 125,
  getStarted: "https://anchorhealthcounseling.com/get-started/",
  portal: "https://anchorhealthcounseling.com/contact-us/",
};

export type Who = "Individuals" | "Couples" | "Families";
export type Therapist = { name: string; cred: string; who: Who[]; minAge: number; states: string[] };

const I: Who[] = ["Individuals"];
const CFI: Who[] = ["Couples", "Families", "Individuals"];

export const team: Therapist[] = [
  { name: "Fruzsina Varga", cred: "LPC", who: I, minAge: 18, states: ["IL"] },
  { name: "Robert Chatterton", cred: "LSW", who: CFI, minAge: 10, states: ["IL"] },
  { name: "Melissa Kucia", cred: "LSW", who: CFI, minAge: 10, states: ["IL"] },
  { name: "Jen Rose", cred: "LCSW", who: I, minAge: 18, states: ["CO", "IL"] },
  { name: "Cheryl Mlcoch", cred: "LPC", who: I, minAge: 18, states: ["CO"] },
  { name: "Emily Lock", cred: "LCSW", who: I, minAge: 18, states: ["IL", "WI"] },
  { name: "Marissa Woods", cred: "LCPC", who: I, minAge: 18, states: ["IL"] },
  { name: "Katelyn McCann", cred: "LCSW", who: I, minAge: 15, states: ["IL"] },
  { name: "Mya Barth", cred: "MA", who: CFI, minAge: 12, states: ["IL"] },
  { name: "Stephanie Ricedorf", cred: "LSW", who: CFI, minAge: 18, states: ["IL"] },
  { name: "Kendra Bowie", cred: "LPC", who: CFI, minAge: 15, states: ["IL"] },
  { name: "Katie Reyes", cred: "LCSW, C-DBT, CCTP", who: I, minAge: 18, states: ["IL"] },
  { name: "Debra Stambaugh", cred: "LCSW, CT, EMDR", who: I, minAge: 18, states: ["IL"] },
  { name: "Susan Stacy", cred: "LCSW", who: ["Families", "Individuals"], minAge: 10, states: ["IL"] },
  { name: "R.J. Heppner", cred: "LCSW", who: I, minAge: 18, states: ["IL"] },
  { name: "Jackie Shelton-Espinosa", cred: "LCSW", who: I, minAge: 18, states: ["IL"] },
  { name: "Kate Ruocco", cred: "LSW", who: CFI, minAge: 15, states: ["IL"] },
  { name: "Ali Goodman", cred: "LPC", who: CFI, minAge: 18, states: ["IL"] },
  { name: "Sami Donovan", cred: "LCPC, CADC", who: I, minAge: 18, states: ["IL"] },
  { name: "Anna Sossenheimer", cred: "LSW", who: I, minAge: 18, states: ["IL"] },
  { name: "Ben Wall", cred: "LPC", who: CFI, minAge: 15, states: ["IL"] },
  { name: "Sally Wilkinson", cred: "LCSW", who: I, minAge: 18, states: ["IL"] },
  { name: "Kirk Davis", cred: "LPC", who: CFI, minAge: 18, states: ["IL"] },
  { name: "Kayleen Kaiser", cred: "LPC", who: I, minAge: 15, states: ["IL"] },
  { name: "Katie Stapleton", cred: "LSW", who: I, minAge: 18, states: ["IL"] },
  { name: "Jacey Evans", cred: "LPC", who: I, minAge: 18, states: ["IL"] },
  { name: "Wende Rudnick", cred: "", who: I, minAge: 18, states: ["IL"] },
  { name: "Sadie Rhomberg", cred: "LPC", who: CFI, minAge: 18, states: ["IL"] },
  { name: "Dr. Candice M. NunnTelfort", cred: "", who: ["Couples", "Individuals"], minAge: 18, states: ["IL"] },
  { name: "Pimaa Mintah", cred: "LPC", who: I, minAge: 18, states: ["IL"] },
  { name: "Patrick Dawley", cred: "LCSW", who: I, minAge: 18, states: ["IL"] },
  { name: "Rachel Muss", cred: "LPC", who: I, minAge: 18, states: ["IL"] },
  { name: "Lizzy Tenison", cred: "LSW", who: I, minAge: 18, states: ["IL"] },
  { name: "Eleni Kaitson", cred: "LCSW", who: I, minAge: 10, states: ["IL"] },
  { name: "Lisset Jimenez", cred: "LCPC", who: I, minAge: 18, states: ["IL"] },
  { name: "Jessica Bailey", cred: "", who: ["Couples", "Individuals"], minAge: 18, states: ["IL"] },
];

export const services = [
  { name: "Individual therapy", line: "One-on-one sessions for anxiety, depression, trauma, stress and personal growth." },
  { name: "Couples therapy", line: "For partners working on communication, trust, or a big change you're going through together." },
  { name: "Teen and adolescent therapy", line: "Help with school stress, identity, friendships and mental health, from age 10." },
  { name: "ADHD", line: "Practical strategies for focus, follow-through and the shame that often rides along." },
  { name: "Anxiety", line: "CBT and ACT tools for worry, panic and the what-ifs that keep you up." },
  { name: "Depression", line: "Steady support for low mood, low energy and losing interest in things you used to like." },
  { name: "Trauma and PTSD", line: "Trauma-informed care, including EMDR-trained clinicians." },
  { name: "Burnout and life transitions", line: "New job, lost job, new baby, empty house. Room to sort out what comes next." },
  { name: "LGBTQ+ affirming therapy", line: "Clinicians who know the territory, so you don't spend sessions explaining it." },
  { name: "Women's mental health", line: "Hormones, caregiving, careers and the pressure to hold all of it." },
  { name: "Men's mental health", line: "A straightforward place to talk about stress, anger, grief and relationships." },
  { name: "Maternal mental health", line: "Support through pregnancy, postpartum and the early years of parenting." },
];

export const plans = [
  { id: "aetna", label: "Aetna", ok: true },
  { id: "bcbs", label: "Blue Cross Blue Shield", ok: true },
  { id: "uhc", label: "UnitedHealthcare", ok: true },
  { id: "cigna", label: "Cigna", ok: true },
  { id: "tricare", label: "TRICARE", ok: true },
  { id: "medicare", label: "Medicare", ok: true },
  { id: "champva", label: "CHAMPVA", ok: true },
  { id: "hmo", label: "An HMO plan", ok: false },
  { id: "medicaid", label: "Medicaid", ok: false },
  { id: "none", label: "No insurance", ok: null },
] as const;

export function planAnswer(id: string): { title: string; body: string } {
  const p = plans.find((x) => x.id === id);
  if (!p) return { title: "", body: "" };
  if (p.ok === true)
    return {
      title: `Yes, we're in network with ${p.label}.`,
      body: `PPO plans are covered. Send your member ID with the intake form and our team checks your benefits before your first session.`,
    };
  if (p.ok === false)
    return {
      title: `${p.label === "Medicaid" ? "Medicaid" : "HMO plans"}: not at this time.`,
      body: `We can't bill ${p.label === "Medicaid" ? "Medicaid" : "HMO plans"} right now. Self-pay sessions are $${anchor.selfPay}, and our intake team can talk through other options with you.`,
    };
  return {
    title: `Self-pay is $${anchor.selfPay} a session.`,
    body: "No insurance needed. You pay per session and can stop or switch therapists anytime.",
  };
}

export const ocdGroup = {
  name: "OCD Treatment Group (ERP)",
  facts: ["12 weeks, closed enrollment", "Mondays at 6:00 PM CT", "Online", "8 to 12 adults (18+)", "Insurance accepted"],
  lead: "Katelyn McCann",
  blurb:
    "Exposure and Response Prevention is the gold-standard treatment for OCD. In a small group that meets every week, you build your own exposure plan and practice it with people who get it.",
};

export const steps = [
  { n: "01", title: "Send the intake form", body: "Any time, day or night. It takes about five minutes and we reply within 24 hours." },
  { n: "02", title: "Talk through your goals", body: "A short call with our team about what's going on, your schedule and your insurance." },
  { n: "03", title: "Meet your therapist", body: "We match you with one of our licensed therapists. If the fit feels off, switching is simple." },
];

export const faqs = [
  {
    q: "What insurance does Anchor Health Counseling accept?",
    a: "We're in network with Aetna, Blue Cross Blue Shield, UnitedHealthcare, Cigna, TRICARE, Medicare and CHAMPVA PPO plans. We can't accept Medicaid or HMO plans at this time. Self-pay sessions are $125.",
  },
  {
    q: "Do you offer online therapy in Illinois and Colorado?",
    a: "Yes. Every therapist at Anchor Health sees clients online through a secure video platform, so you can meet from home anywhere in Illinois or Colorado.",
  },
  {
    q: "How quickly can I start therapy?",
    a: "You can send the intake form any time, and our team replies within 24 hours. We match you with a therapist as fast as we can, so you aren't waiting weeks or months to start.",
  },
  {
    q: "Do you see teens and couples?",
    a: "Yes. Several of our therapists see teens from age 10, and many work with couples and families as well as individuals.",
  },
  {
    q: "What if my therapist isn't the right fit?",
    a: "Tell us and we'll rematch you. Switching therapists at Anchor Health is confidential and judgment-free.",
  },
  {
    q: "Is therapy at Anchor Health confidential?",
    a: "Yes. All sessions are confidential and HIPAA compliant, and we use secure platforms to protect your information.",
  },
  {
    q: "What kinds of therapy do your clinicians use?",
    a: "Evidence-based approaches such as CBT, ACT, DBT, EMDR and trauma-informed care, fitted to your goals.",
  },
];

// Unsplash photos (free license), credited on each page.
export const photos = {
  chicago: { src: "https://images.unsplash.com/photo-1493134799591-2c9eed26201a", alt: "Chicago skyline across Lake Michigan" },
  colorado: { src: "https://images.unsplash.com/photo-1768088989242-6ddd0a0b993b", alt: "Mountains and forest reflected in a calm Colorado lake" },
  videoCall: { src: "https://images.unsplash.com/photo-1758521541324-d304c5303fe5", alt: "A young woman waves at her therapist on a laptop video call" },
  floor: { src: "https://images.unsplash.com/photo-1648737963503-1a26da876aca", alt: "A woman sitting on the floor at home with a laptop" },
  dock: { src: "https://images.unsplash.com/photo-1576418268033-e1bacb7104c7", alt: "A wooden dock over calm water" },
  journal: { src: "https://images.unsplash.com/photo-1517971129774-8a2b38fa128e", alt: "A woman writing in a notebook by a window" },
  couple: { src: "https://images.unsplash.com/photo-1655759738595-418970010986", alt: "A couple laughing together" },
  teen: { src: "https://images.unsplash.com/photo-1777398573520-b950fdbf4ede", alt: "A young woman with curly hair smiling outdoors" },
};

export const img = (src: string, w = 1200) => `${src}?auto=format&fit=crop&w=${w}&q=72`;
