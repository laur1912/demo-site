// Marigold House Counseling: a made-up Asheville, NC practice used for the
// contact page example. All names, numbers and addresses are placeholders.

export const brand = {
  name: "Marigold House Counseling",
  short: "Marigold House",
  url: "https://marigoldhouse.example",
  phone: "(828) 555-0172",
  phoneHref: "tel:+18285550172",
  smsHref: "sms:+18285550172",
  email: "hello@marigoldhouse.example",
  address: {
    street: "48 Broadway St, Suite 210",
    locality: "Asheville",
    region: "NC",
    postalCode: "28801",
  },
  hoursText: "Monday to Thursday, 8 am to 6 pm. Friday, 8 am to 2 pm.",
  coordinator: {
    name: "Nadia Okafor",
    role: "Client care coordinator",
    initials: "NO",
    photo: "https://images.unsplash.com/photo-1758876019290-be620a8971f3",
    credit: "Vitaly Gariev on Unsplash",
    creditUrl: "https://unsplash.com/photos/a-woman-smiles-with-arms-crossed-in-an-office-H4pu_HlwZNY",
  },
};

export const nav = [
  { label: "Therapy", href: "#fit" },
  { label: "Our team", href: "#fit" },
  { label: "Fees & insurance", href: "#faq" },
  { label: "Contact", href: "#form" },
];

export const heroFacts = [
  "Free 15-minute phone consult",
  "In person in downtown Asheville or by video anywhere in North Carolina",
  "We reply within one business day",
  "In network with BCBS of NC, Aetna, Cigna and UnitedHealthcare",
];

export const steps = [
  {
    key: "reach",
    label: "Reach out",
    tag: "About 3 minutes",
    title: "Send us a note",
    body: "Fill out the short form below or call us. Tell us as much or as little as you like. A first name and a way to reach you is enough to start.",
    points: [
      "No referral needed",
      "Nothing you write is shared outside our care team",
      "Not sure what to say? Pick “Not sure yet” and we will take it from there",
    ],
    cta: { label: "Go to the form", href: "#form" },
  },
  {
    key: "consult",
    label: "Free consult",
    tag: "15 minutes, free",
    title: "Talk with Nadia",
    body: "Nadia, our client care coordinator, calls you back within one business day. She asks a few questions, checks your insurance and answers anything on your mind.",
    points: [
      "We call at the time you choose",
      "We confirm your coverage before you book",
      "If we are not the right fit, we send you names of people who are",
    ],
    cta: { label: "Call (828) 555-0172", href: "tel:+18285550172" },
  },
  {
    key: "first",
    label: "First session",
    tag: "Usually within 7 days",
    title: "Meet your therapist",
    body: "You get matched with a therapist whose training fits what you are carrying. Your first session is 60 minutes, in our office or by video.",
    points: [
      "Paperwork is online and takes about 10 minutes",
      "Bring questions. Your therapist will want to hear them",
      "You decide the pace from there",
    ],
    cta: { label: "Start with the form", href: "#form" },
  },
];

export const concerns = [
  "Anxiety or worry",
  "Low mood or depression",
  "Relationship or couples",
  "Grief or loss",
  "Trauma",
  "Life change",
  "My teen",
  "Not sure yet",
];

export const insurers = [
  "Blue Cross NC",
  "Aetna",
  "Cigna",
  "UnitedHealthcare",
  "Self-pay",
  "Not sure",
];

export const picker = [
  {
    feel: "I can't shut my brain off at night.",
    start: "Anxiety therapy",
    why: "Most people with racing thoughts start with CBT and a few body-based tools. Many feel a shift within 8 to 12 sessions.",
    who: "Matched with June Albright, LCMHC",
  },
  {
    feel: "My partner and I keep having the same fight.",
    start: "Couples therapy",
    why: "We use the Gottman Method and EFT. Both partners join a longer first session so the therapist can hear each of you.",
    who: "Matched with Theo Ramirez, LMFT",
  },
  {
    feel: "Someone I love died and I'm stuck.",
    start: "Grief counseling",
    why: "Grief work goes at your pace. Some people come for a few months, some for longer, and both are normal.",
    who: "Matched with Anne-Marie Cole, LCSW",
  },
  {
    feel: "Something happened and I still feel it in my body.",
    start: "Trauma therapy and EMDR",
    why: "Our trauma clinicians are trained in EMDR and spend the first sessions building safety before any processing starts.",
    who: "Matched with June Albright, LCMHC",
  },
  {
    feel: "I honestly don't know. I just want to feel better.",
    start: "A conversation with Nadia",
    why: "That is a fine place to start. A 15-minute call is usually enough for us to point you to the right person.",
    who: "Matched after your free consult",
  },
];

export const whoWeHelp = [
  "Adults 18 and up",
  "Teens 13 to 17",
  "Couples and partners",
  "New and expecting parents",
  "LGBTQIA+ clients",
  "Healthcare workers",
];

export const faqs = [
  {
    q: "Does Marigold House take insurance?",
    a: "Yes. We are in network with Blue Cross NC, Aetna, Cigna and UnitedHealthcare. We check your benefits before your first session so you know your copay ahead of time. Self-pay is $150 for a 53-minute session, and we hold a few sliding-scale spots.",
  },
  {
    q: "How fast will someone get back to me?",
    a: "Within one business day. Most messages sent before 3 pm get a call or email the same day. If you write on a weekend, expect to hear from us Monday morning.",
  },
  {
    q: "What happens in the first session?",
    a: "Your first session is 60 minutes. Your therapist asks about what brought you in, your history and what you want to change. You leave with a rough plan and a sense of whether the fit feels right.",
  },
  {
    q: "Is the phone consult free?",
    a: "Yes. The 15-minute consult with our client care coordinator is free and there is no obligation to book.",
  },
  {
    q: "Do you offer therapy online?",
    a: "Yes. Video sessions are available to anyone located in North Carolina at the time of the session. In-person sessions are at our office at 48 Broadway St in downtown Asheville.",
  },
  {
    q: "Do I need a referral from my doctor?",
    a: "No. You can contact us directly. A few insurance plans ask for a referral, and we will tell you during the consult if yours does.",
  },
  {
    q: "Can I text instead of call?",
    a: "Yes. Text (828) 555-0172 during office hours to set up a time to talk. Please keep clinical details out of texts, since texting is not fully private.",
  },
  {
    q: "What if I need help right now?",
    a: "We are not a crisis service and cannot respond to urgent messages. If you are in crisis, call or text 988, the Suicide and Crisis Lifeline, or call 911.",
  },
];

// Short answer-first lines shown in the hero area and used in schema.
export const quickAnswers = faqs.slice(0, 3);
