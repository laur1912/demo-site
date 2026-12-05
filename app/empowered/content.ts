// Empowered Therapy (Chicago) homepage content. Facts come from empoweredtherapy.org;
// copy is rewritten for this demo. Edit here to change wording without touching layout.

export const brand = {
  name: "Empowered Therapy",
  tagline: ["Heal", "Rebuild", "Change"] as const,
  phone: "312-555-0142",
  phoneHref: "tel:+13125550142",
  fax: "312-555-0143",
  email: "info@empoweredtherapy.org",
  billingEmail: "billing@empoweredtherapy.org",
  address: { street: "155 Michigan Ave, Suite 444", city: "Chicago, IL 60601" },
  neighborhood: "The Loop",
  founder: "Elizabeth Burke",
  liveSite: "https://empoweredtherapy.org/",
  // Demo uses placeholder 555 numbers and no outbound links (Lauren, Dec 5).
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Specialties", href: "#specialties" },
  { label: "How it works", href: "#journey" },
  { label: "Our story", href: "#story" },
  { label: "FAQ", href: "#faq" },
];

export type Feeling = {
  id: string;
  chip: string;
  title: string;
  body: string;
  services: string[];
};

export const feelings: Feeling[] = [
  {
    id: "anxious",
    chip: "Wound up and anxious",
    title: "Let's turn the volume down",
    body: "Racing thoughts, a tight chest, a brain that won't clock out at night. We help you understand what's driving the anxiety and build skills that hold up on a hard Tuesday.",
    services: ["Anxiety therapy", "EMDR", "Internal Family Systems"],
  },
  {
    id: "heavy",
    chip: "Heavy and low",
    title: "You don't have to push through alone",
    body: "When getting out of bed feels like a project, small steps count. Your therapist meets you where you are and helps you find your footing again.",
    services: ["Depression support", "Art therapy", "Medication management"],
  },
  {
    id: "partner",
    chip: "Out of sync with my partner",
    title: "Find your way back to each other",
    body: "Same fight, different week? Couples work at Empowered focuses on communication, trust and the patterns that keep you stuck.",
    services: ["Couples therapy", "Individual therapy for one partner"],
  },
  {
    id: "change",
    chip: "In the middle of a big change",
    title: "Room to land",
    body: "A move, a breakup, a new job, a new baby. Even good change shakes things up. Therapy gives you a steady place to sort through it.",
    services: ["Life transitions", "Perinatal therapy", "Women's issues"],
  },
  {
    id: "past",
    chip: "Carrying something from the past",
    title: "Heal at your own pace",
    body: "Trauma-informed care means you set the speed. Our clinicians use approaches like EMDR and IFS to help old pain lose its grip.",
    services: ["Trauma therapy", "EMDR", "Grief support"],
  },
  {
    id: "body",
    chip: "At war with food or my body",
    title: "Make peace with your body",
    body: "Eating disorder care here is compassionate and practical, with movement and creative work alongside talk therapy when it helps.",
    services: ["Eating disorder therapy", "Dance Movement Therapy"],
  },
  {
    id: "identity",
    chip: "Figuring out who I am",
    title: "Be fully yourself here",
    body: "Gender affirming, LGBTQIA+ affirming care with therapists who get it, so you can spend the session on you instead of explaining yourself.",
    services: ["LGBTQIA+ and gender affirming therapy"],
  },
];

export const specialties = [
  {
    id: "art",
    name: "Art therapy",
    blurb: "Some feelings come out easier through a brush than a sentence. No art skills needed.",
    hint: "Draw on this card",
  },
  {
    id: "emdr",
    name: "EMDR",
    blurb: "Guided bilateral movement helps your brain reprocess painful memories so they sting less.",
    hint: "Follow the dot",
  },
  {
    id: "ifs",
    name: "Internal Family Systems",
    blurb: "Get to know the parts of you that worry, protect and push, and help them work as a team.",
    hint: "Hover to meet your parts",
  },
  {
    id: "dance",
    name: "Dance Movement Therapy",
    blurb: "Your body holds stories too. Movement gives them somewhere to go.",
    hint: "Move your cursor across",
  },
];

export const journey = [
  { title: "Reach out", body: "Call or send a note. Our intake team listens and matches you with a therapist who fits." },
  { title: "First session", body: "Your therapist learns your story and goals, and you build a plan together." },
  { title: "Do the work", body: "Regular sessions with evidence-based tools, at a pace that feels right." },
  { title: "Bring it home", body: "You start using what you've learned in real life, with support as you go." },
  { title: "Stay supported", body: "Keep going, taper down, or check in now and then. It's your call." },
];

// Quoted as they appear on empoweredtherapy.org.
export const reviews = [
  {
    name: "Morgan T.",
    quote:
      "Linda was great getting me onboarded. She made it very personal and after calling multiple therapy offices, I feel like she made it very easy for me to find somewhere I would be comfortable. Looking forward to starting therapy now!",
  },
  {
    name: "Rebeka M.",
    quote: "I utilized Empowered therapy for both individual and couples counseling and had wonderful experiences with both!",
  },
];

export const telehealthStates = "Illinois, Michigan, Ohio, Vermont, Minnesota and PsyPact states";

export const insurance = ["BCBS PPO", "United PPO", "Aetna", "United Healthcare / Optum", "Private pay"];

export const faqs = [
  {
    q: "How many sessions will I need?",
    a: "It depends on what you came in for. Some people get what they need in a short stretch of focused work, and others like having longer-term support. You and your therapist check in on this as you go.",
  },
  {
    q: "Can I do therapy online?",
    a: "Yes. Video sessions run on a secure telehealth platform for clients in Illinois, Michigan, Ohio, Vermont, Minnesota and PsyPact states. Many Chicago clients mix video with visits to our Loop office.",
  },
  {
    q: "Is what I say confidential?",
    a: "Yes. A few legal exceptions exist around safety, and your therapist walks you through them in your first session so there are no surprises.",
  },
  {
    q: "What do you help with?",
    a: "A wide range, including anxiety, depression, relationship concerns, life transitions, trauma, grief, ADHD, eating disorders and substance use.",
  },
  {
    q: "Do you offer couples therapy?",
    a: "We do. Couples sessions focus on communication, trust and getting your relationship on steadier ground.",
  },
  {
    q: "How do I get started?",
    a: "Call us or send a message. Someone from our team will get back to you and help match you with a therapist.",
  },
];

// Short, answer-first facts. Shown on the page and fed to schema markup so answer
// engines (Google AI Overviews, ChatGPT, Perplexity) can quote them directly.
export const quickAnswers = [
  {
    q: "What is Empowered Therapy?",
    a: "Empowered Therapy is a trauma-informed group therapy practice in Chicago, founded by Elizabeth Burke, that works with individuals and couples.",
  },
  {
    q: "Where is Empowered Therapy located?",
    a: "The office is at 155 Michigan Ave, Suite 444, Chicago, IL 60601, in The Loop. Video sessions are available in Illinois, Michigan, Ohio, Vermont, Minnesota and PsyPact states.",
  },
  {
    q: "Does Empowered Therapy take insurance?",
    a: "Yes. The practice is in network with BCBS PPO, United PPO, Aetna and United Healthcare / Optum, and also offers private pay.",
  },
  {
    q: "What specialties does Empowered Therapy offer?",
    a: "Along with talk therapy, clinicians offer art therapy, EMDR, Internal Family Systems (IFS) and Dance Movement Therapy.",
  },
];

export const glance = [
  { k: "Who it's for", v: "Adults, teens and couples, with a special focus on women" },
  { k: "What we treat", v: "Anxiety, depression, relationships, trauma, grief, life changes, eating disorders and more" },
  { k: "Approaches", v: "Talk therapy, EMDR, IFS, art therapy and Dance Movement Therapy" },
  { k: "Where", v: "155 Michigan Ave, Suite 444, in The Loop, and online in IL, MI, OH, VT, MN and PsyPact states" },
  { k: "Insurance", v: "BCBS PPO, United PPO, Aetna and United Healthcare / Optum. Private pay too." },
];
