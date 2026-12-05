// Content for the EMDR page. Cairnline Therapy is a made-up sample brand.

export const brand = {
  name: "Cairnline Therapy",
  tagline: "EMDR and trauma care in Plano",
  phone: "(972) 555-0148",
  phoneHref: "+19725550148",
  street: "5000 Legacy Ridge Dr, Suite 210",
  zip: "75093",
  hours: "Mon to Thu, 9 am to 6 pm",
  clinician: "Mara Ellison, MA, LPC",
  reviewed: "2026-12-05",
  reviewedLabel: "December 2026",
  photo: {
    src: "https://images.unsplash.com/photo-1748159997943-968c9271a3a8?w=640&h=640&fit=crop&crop=faces&q=70&auto=format",
    credit: "Dmitry Reshetnikov",
    creditUrl: "https://unsplash.com/photos/woman-smiles-radiantly-with-dappled-light-D_nNuNsqExM",
  },
};

// Short facts block. Each line answers one common question on its own.
export const facts = [
  { k: "Session length", v: "50 minutes" },
  { k: "Fee", v: "$225 per session, private pay" },
  { k: "Insurance", v: "Out-of-network, monthly superbill" },
  { k: "Where", v: "Plano office or virtual anywhere in Texas" },
  { k: "First step", v: "Free 15-minute consult" },
];

export const links = {
  contact: "/contact",
  fees: "/fees-insurance",
  anxiety: "/services/anxiety-therapy",
  depression: "/services/depression-therapy",
  betrayal: "/services/couples-therapy",
  emdria: "https://www.emdria.org/",
};

export const toc = [
  { id: "signs", label: "What Are the Signs You Need EMDR Therapy?" },
  { id: "how-it-works", label: "How Does EMDR Therapy Work?" },
  { id: "session", label: "What Happens in an EMDR Session?" },
  { id: "beyond-trauma", label: "What Can EMDR Help With Besides Trauma?" },
  { id: "virtual", label: "Can EMDR Therapy Be Done Virtually?" },
  { id: "recovery", label: "What Does Recovery Feel Like?" },
  { id: "cost", label: "How Much Does EMDR Therapy Cost?" },
  { id: "office", label: "EMDR Therapy Near Dallas: My Plano Office" },
  { id: "faq", label: "EMDR Therapy FAQ" },
];

export const faqs = [
  {
    q: "Will I have to describe my trauma in detail for EMDR to work?",
    a: "No. EMDR works on how the memory is stored in your nervous system, so you don't need to retell it in detail. You share as much or as little as feels right, and the processing still works.",
  },
  {
    q: "What if I am afraid EMDR will overwhelm me?",
    a: "We only begin reprocessing once you're ready, after we've built grounding skills together. You control the pace, and we agree on a stop signal you can use at any point.",
  },
  {
    q: "How do we decide if EMDR is the right therapy for me?",
    a: "We decide together, through an assessment of your history and goals. Sometimes stabilization comes first, and I won't push EMDR if another approach suits you better.",
  },
  {
    q: "What will I feel after an EMDR session?",
    a: "It varies. Some people feel lighter right away, and others feel tired or tender for a day, a kind of emotional hangover. Every session ends with grounding and a plan for looking after yourself.",
  },
  {
    q: "Is EMDR helpful for Complex PTSD (C-PTSD)?",
    a: "Yes, when it's paced carefully. With C-PTSD I usually spend longer in the preparation phase and bring in attachment-focused work so reprocessing feels manageable.",
  },
  {
    q: "Is EMDR covered by insurance?",
    a: "I'm private pay, so I don't bill insurance directly. I can give you a superbill to submit for possible out-of-network reimbursement. Check your plan's out-of-network mental health benefits first.",
  },
  {
    q: "Who is EMDR not recommended for?",
    a: "EMDR may need to wait or be adapted if you're in an active crisis, don't yet have ways to calm yourself when distressed, or are dealing with some dissociative symptoms. We start with preparation and only move into reprocessing when you're ready.",
  },
  {
    q: "Can you do EMDR on yourself?",
    a: "Self-guided tapping can help you settle in a stressful moment. Full EMDR reprocessing should be done with a trained therapist who can pace the work and keep you grounded.",
  },
];
