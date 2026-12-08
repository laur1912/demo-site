// Annapolis Counseling Center: shared content for both home page demos.
// Facts and copy come from their live 2026 home page draft. Team photos are
// served from their own site so the demo shows the real people.

export const base = "/c/kntw94njpasa57";
const wp = "https://annapoliscounselingcenter.com/wp-content/uploads";

export const practice = {
  name: "Annapolis Counseling Center",
  short: "Annapolis Counseling",
  liveSite: "https://annapoliscounselingcenter.com/",
  logo: `${wp}/2025/03/2-1.png`,
  heroVideo: `${wp}/2024/10/Untitled-design-4.mp4`,
  phone: "(410) 280-9444",
  tel: "+14102809444",
  email: "info@annapoliscounselingcenter.com",
  street: "147 Old Solomons Island Rd, Suite 303",
  city: "Annapolis",
  region: "MD",
  zip: "21401",
  hours: [
    { days: "Monday to Friday", time: "8:00 a.m. to 8:00 p.m." },
    { days: "Saturday and Sunday", time: "By appointment only" },
  ],
  pillars: ["Heal", "Grow", "Connect", "Thrive"],
  links: {
    start: "https://annapoliscounselingcenter.com/contact-us/",
    team: "https://annapoliscounselingcenter.com/about-us/mental-health-providers/",
    services: "https://annapoliscounselingcenter.com/therapy-services/",
    reviews: "https://annapoliscounselingcenter.com/testimonials/",
    blog: "https://annapoliscounselingcenter.com/mental-health-resources/",
    facebook: "https://www.facebook.com/annapoliscounseling",
    instagram: "https://www.instagram.com/annapoliscounseling/",
  },
};

export const nav = [
  { label: "About", href: "#team" },
  { label: "Services", href: "#help" },
  { label: "Our therapists", href: "#team" },
  { label: "Getting started", href: "#start" },
  { label: "FAQ", href: "#faq" },
];

export const checkIn = [
  "You feel overwhelmed more often.",
  "It's harder to enjoy things you usually like.",
  "You're having trouble sleeping.",
  "You feel more irritable, anxious, or down.",
  "Daily responsibilities feel harder to keep up with.",
  "Your relationships feel more strained than usual.",
];

export const surface = [
  "Can't turn your brain off at night",
  "Snapping at people you love",
  "That Sunday-night dread",
  "Feeling numb or on edge",
];

export const underneath = [
  "Patterns learned growing up",
  "Grief or trauma that never got processed",
  "A harsh inner critic",
  "Disconnection in close relationships",
  "A big life change you never got to pause for",
];

export const pillars = [
  { word: "Heal", body: "Relief from the anxiety, sadness, or stress that's been weighing on you." },
  { word: "Grow", body: "A clearer sense of yourself, and skills you can lean on when life gets hard." },
  { word: "Connect", body: "Closer relationships with the people who matter, and a kinder voice toward yourself." },
  { word: "Thrive", body: "More steadiness, energy, and hope for what's next." },
];

export const audiences = [
  {
    key: "individuals",
    label: "Individuals",
    title: "For when you're carrying more than you let on",
    body: "Whether it's anxiety, a low season that won't lift, or a past that keeps showing up in the present, we'll help you understand what's going on and what to do about it.",
    signs: [
      "You're functioning, but it's taking everything you've got",
      "The same patterns keep repeating",
      "Something feels off, even if you can't name it yet",
    ],
    cta: "Explore individual therapy",
  },
  {
    key: "couples",
    label: "Couples",
    title: "For when the same argument keeps coming back",
    body: "Couples counseling gives you both a calmer place to talk, listen, and figure out what each of you needs, whether you've been together two years or twenty.",
    signs: [
      "Conversations turn into arguments fast",
      "You feel more like roommates than partners",
      "A hard season left distance between you",
    ],
    cta: "Explore couples counseling",
  },
  {
    key: "teens",
    label: "Teens",
    title: "For teens who need someone outside the family to talk to",
    body: "Teens get a space of their own with a therapist who gets the pressure of school, friends, and phones, and parents get guidance on how to help at home.",
    signs: [
      "Pulling away from family or friends",
      "Big swings in mood, sleep, or grades",
      "Worry or stress that seems bigger than the situation",
    ],
    cta: "Explore therapy for teens",
  },
  {
    key: "children",
    label: "Children",
    title: "For kids working through big feelings",
    body: "Younger children often show stress through behavior before they can put it into words. Play and family involvement help them build skills that stick.",
    signs: [
      "Meltdowns or worries that are hard to settle",
      "Trouble adjusting to a move, divorce, or loss",
      "Changes at school that teachers are noticing",
    ],
    cta: "Explore therapy for children",
  },
];

export const concerns = [
  { name: "Anxiety", body: "Racing thoughts, constant what-ifs, a body that won't settle. We'll help you calm the alarm and feel steadier day to day." },
  { name: "Depression", body: "When the color drains out of things and getting through the day takes everything. We'll help you find your footing again." },
  { name: "Trauma and PTSD", body: "Hard experiences can keep echoing long after they end. We use trauma-informed approaches, including EMDR, to help your nervous system settle." },
  { name: "Relationship issues", body: "Conflict, distance, or patterns you keep repeating with partners, family, or friends. We'll help you understand them and try something new." },
  { name: "Stress management", body: "Work, caregiving, and everything in between. Learn ways to manage pressure before it manages you." },
  { name: "Self-esteem", body: "If your inner critic is the loudest voice in the room, therapy can help you build a more honest and kinder way of seeing yourself." },
  { name: "Life transitions", body: "New jobs, moves, retirement, a baby, a breakup, a diagnosis. Change can shake even steady people, and it helps to have support while you adjust." },
];

const photo = (p: string) => `${wp}/${p}`;
export const team = [
  { name: "Lance David", creds: "MA, LCPC", line: "For when life feels harder than you thought it would be.", photo: photo("2025/03/lance-1-1.jpg") },
  { name: "Daniel Wetherbee", creds: "MA, LCPC", line: "Nearly 20 years of experience working with youth and families.", photo: photo("2026/01/123_1.jpeg") },
  { name: "Sara Williams", creds: "MA, LGPC", line: "For feeling stuck, disconnected, and ready for change.", photo: photo("2025/03/Sara-Williams-1.jpg") },
  { name: "Lisa Bridges", creds: "LCSW-C", line: "Depression, anxiety, life changes, and relationship issues.", photo: photo("2025/03/20241112_141128-1536x2048-1.jpg") },
  { name: "Grace David", creds: "MA, LCPC", line: "A natural listener who leads with intuition and compassion.", photo: photo("2025/03/Grace-David-Headshot.jpeg") },
  { name: "Angela Martino", creds: "MA, LGPC", line: "For when you're not sure how to move forward, or where to start.", photo: photo("2025/01/Angela-Photo.png") },
  { name: "Doug Karr", creds: "MA, LGPC", line: "Building confidence through experiential therapy.", photo: photo("2025/10/Untitled-design-18.png") },
  { name: "Gabrielle Johnson", creds: "MA, LGPC", line: "It's never too late to tap into your full potential.", photo: photo("2025/03/Gabrielle-Johnson-1.png") },
  { name: "Darlene Greer", creds: "MS, LGPC", line: "Compassion, positivity, and purpose, wherever you are right now.", photo: photo("2025/12/Untitled-design-9.png") },
  { name: "Kachen Alsop", creds: "M.Ed., MA, LGPC", line: "For when you know things could be better, but aren't sure how.", photo: photo("2025/03/Kachen-1.jpg") },
];

export const promise = [
  { title: "Intensely on your side", body: "We take what you're going through seriously and stay invested in your progress at every step." },
  { title: "No need to have it figured out", body: "You don't need the right words or a clear diagnosis to start. Bring what you've got, and we'll take it from there." },
  { title: "Human, with a sense of humor", body: "We're skilled professionals who don't take ourselves too seriously, so therapy feels like talking with real people." },
];

export const reviews = [
  { quote: "I've been a patient at Annapolis Counseling Center for three years and have had an absolutely positive and healing experience… It's a great practice for those who want a contemporary yet research-based approach to therapy and counseling.", who: "Maureen B.", where: "Google review" },
  { quote: "Such wonderful clinicians that truly care about their clients… I always hear the best things about the quality of care from the very first phone call all the way through the therapy and healing journey.", who: "Dolly U.", where: "Facebook review" },
  { quote: "One of the most forward-thinking and industrious counseling clinics that I have had the pleasure of working with… They go above and beyond and are very compassionate towards their clients.", who: "Maria S.", where: "Google review" },
];

export const steps = [
  { title: "Reach out", body: "Call, email, or fill out our short form. Share as much or as little as you're comfortable with." },
  { title: "Get matched", body: "We'll pair you with the therapist whose training and approach fit what you're looking for." },
  { title: "Start your first session", body: "Meet in person at our Annapolis office or online from anywhere in Maryland." },
];

export const privatePay = [
  "No diagnosis needed for insurance approval",
  "No insurance-imposed limits on sessions",
  "More privacy over your health information",
  "Out-of-network benefits may help cover the cost",
];

// Short, direct answers written for search and AI answer engines.
export const quickAnswers = [
  { q: "Where is Annapolis Counseling Center?", a: "Our office is at 147 Old Solomons Island Rd, Suite 303, Annapolis, MD 21401. We also see clients online anywhere in Maryland." },
  { q: "Who do you see?", a: "Individuals, couples, teens, and children. Our team of ten licensed therapists covers anxiety, depression, trauma, relationships, life transitions, and more." },
  { q: "Do you take insurance?", a: "We're a private-pay practice. We don't bill insurance directly, but out-of-network benefits may reimburse part of the cost." },
  { q: "When are you open?", a: "Monday to Friday from 8:00 a.m. to 8:00 p.m., with weekend sessions by appointment." },
];

export const faqs = [
  { q: "Do you take insurance?", a: "We're a private-pay practice, so we don't bill insurance directly. If your plan includes out-of-network benefits, you may be able to get reimbursed for part of the cost, and we're happy to talk through how that works." },
  { q: "Do you offer online therapy?", a: "Yes. You can meet with your therapist online from anywhere in Maryland, or in person at our Annapolis office. Many clients mix the two." },
  { q: "What happens in the first session?", a: "Your therapist will ask what brought you in, what you'd like to be different, and a bit about your history. You can share at your own pace. By the end you'll have a sense of the fit and a plan for next steps." },
  { q: "How do I know which therapist is right for me?", a: "You don't have to figure that out alone. Tell us a little about what's going on and what matters to you in a therapist, and we'll match you with someone whose training and style fit." },
  { q: "What are your hours?", a: "We're open Monday to Friday from 8:00 a.m. to 8:00 p.m. Saturday and Sunday sessions are available by appointment." },
  { q: "Is therapy confidential?", a: "Yes. What you share stays between you and your therapist, with a few legal exceptions related to safety that your therapist will explain at the start. Private pay also means no diagnosis goes to an insurance company." },
  { q: "What is EMDR therapy?", a: "Eye Movement Desensitization and Reprocessing (EMDR) is a well-researched therapy that helps the brain reprocess painful memories so they feel less overwhelming. It's often used for trauma, anxiety, and experiences that talk therapy alone hasn't fully resolved." },
];

export function jsonLd(path: string, description: string) {
  const id = `${practice.liveSite}#practice`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": id,
        name: practice.name,
        url: practice.liveSite,
        logo: practice.logo,
        image: practice.logo,
        description,
        slogan: "Heal. Grow. Connect. Thrive.",
        telephone: "+1-410-280-9444",
        email: practice.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: practice.street,
          addressLocality: practice.city,
          addressRegion: practice.region,
          postalCode: practice.zip,
          addressCountry: "US",
        },
        areaServed: [{ "@type": "City", name: "Annapolis" }, { "@type": "State", name: "Maryland" }],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "20:00",
          },
        ],
        medicalSpecialty: "Psychiatric",
        paymentAccepted: "Private pay; out-of-network reimbursement may apply",
        sameAs: [practice.links.facebook, practice.links.instagram],
        availableService: [...concerns.map((c) => c.name), "EMDR therapy", "Couples counseling", "Teen therapy", "Child therapy", "Online therapy"].map(
          (name) => ({ "@type": "MedicalTherapy", name }),
        ),
        employee: team.map((t) => ({ "@type": "Person", name: t.name, jobTitle: `Therapist, ${t.creds}`, image: t.photo })),
      },
      {
        "@type": "WebPage",
        url: path,
        name: `${practice.name} | Therapy in Annapolis, MD`,
        about: { "@id": id },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
      },
      {
        "@type": "FAQPage",
        mainEntity: [...quickAnswers, ...faqs.filter((f) => !quickAnswers.some((q) => q.q === f.q))].map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "HowTo",
        name: "How to start therapy at Annapolis Counseling Center",
        step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body })),
      },
    ],
  };
}
