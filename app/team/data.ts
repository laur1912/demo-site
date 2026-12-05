// Ferncroft Perinatal & Family Therapy: a made-up group practice for the demo.
// Every person, license number, address and phone number here is fictional.

export const brand = {
  name: "Ferncroft",
  fullName: "Ferncroft Perinatal & Family Therapy",
  tagline: "Perinatal & family therapy",
  phone: "(612) 555-0193",
  phoneHref: "+16125550193",
  email: "hello@ferncroft.example",
  hours: "Monday to Friday 8 am to 8 pm, Saturday 9 am to 1 pm",
  reviewed: "2026-12-01",
  reviewedLabel: "December 1, 2026",
  offices: [
    {
      id: "minneapolis",
      label: "Minneapolis (Linden Hills)",
      street: "4312 Upton Ave S, Suite 2",
      city: "Minneapolis",
      zip: "55410",
    },
    {
      id: "st-paul",
      label: "St. Paul (Mac-Groveland)",
      street: "1680 Grand Ave, Floor 2",
      city: "St. Paul",
      zip: "55105",
    },
  ],
};

export const basePath = "/team";

// ----- Filter vocabulary -----------------------------------------------------

export type FilterKey = "focus" | "clients" | "where" | "insurance" | "when";

export const filterGroups: { key: FilterKey; label: string; options: { id: string; label: string }[] }[] = [
  {
    key: "focus",
    label: "What you want help with",
    options: [
      { id: "pregnancy", label: "Pregnancy" },
      { id: "postpartum", label: "Postpartum depression & anxiety" },
      { id: "birth-trauma", label: "Birth trauma" },
      { id: "fertility", label: "Fertility & IVF" },
      { id: "loss", label: "Pregnancy & infant loss" },
      { id: "nicu", label: "NICU parents" },
      { id: "couples", label: "Couples after baby" },
      { id: "dads", label: "Dads & non-birthing partners" },
      { id: "parenting", label: "Parenting young kids" },
      { id: "teens", label: "Teens & families" },
      { id: "lgbtq", label: "LGBTQ+ family building" },
      { id: "identity", label: "Identity & return to work" },
    ],
  },
  {
    key: "clients",
    label: "Who's coming",
    options: [
      { id: "individual", label: "Just me" },
      { id: "couple", label: "Me and my partner" },
      { id: "teen", label: "My teen (13+)" },
    ],
  },
  {
    key: "where",
    label: "Where",
    options: [
      { id: "minneapolis", label: "In person, Minneapolis" },
      { id: "st-paul", label: "In person, St. Paul" },
      { id: "virtual", label: "Video, anywhere in Minnesota" },
    ],
  },
  {
    key: "insurance",
    label: "How you'll pay",
    options: [
      { id: "bcbs", label: "Blue Cross MN" },
      { id: "healthpartners", label: "HealthPartners" },
      { id: "medica", label: "Medica" },
      { id: "private", label: "Private pay or superbill" },
      { id: "sliding", label: "Reduced fee spots" },
    ],
  },
  {
    key: "when",
    label: "Openings",
    options: [
      { id: "new", label: "Taking new clients now" },
      { id: "evenings", label: "Evenings" },
      { id: "saturdays", label: "Saturdays" },
    ],
  },
];

export const labelFor = (key: FilterKey, id: string) =>
  filterGroups.find((g) => g.key === key)?.options.find((o) => o.id === id)?.label ?? id;

// Stock photos (Unsplash License), hotlinked per Unsplash guidelines.
export type Photo = { id: string; credit: string; creditUrl: string };

// ----- Clinicians ------------------------------------------------------------

export type Clinician = {
  slug: string;
  name: string;
  first: string;
  credentials: string;
  pronouns: string;
  role: string;
  licenseType: string;
  license: string; // fictional
  accepting: "yes" | "waitlist";
  focus: string[];
  clients: string[];
  where: string[];
  insurance: string[];
  when: string[];
  languages: string[];
  fee: string;
  approaches: string[];
  certifications: string[];
  education: string[];
  summary: string; // one answer-first sentence for cards and schema
  quote: string;
  bio: string[];
  qa: { q: string; a: string }[];
  photo: Photo;
};

export const clinicians: Clinician[] = [
  {
    slug: "noor-haddad",
    name: "Dr. Noor Haddad",
    first: "Noor",
    credentials: "PsyD, LP, PMH-C",
    pronouns: "she/her",
    role: "Founder and clinical director",
    licenseType: "Licensed Psychologist",
    license: "MN Board of Psychology LP 0000 (sample)",
    accepting: "waitlist",
    focus: ["postpartum", "birth-trauma", "pregnancy", "loss"],
    clients: ["individual"],
    where: ["minneapolis", "virtual"],
    insurance: ["bcbs", "healthpartners", "private"],
    when: [],
    languages: ["English", "Arabic"],
    fee: "$240 per 53-minute session",
    approaches: ["EMDR", "Cognitive behavioral therapy (CBT)", "Acceptance and commitment therapy (ACT)"],
    certifications: ["Perinatal Mental Health Certification (PMH-C)", "EMDRIA Certified Therapist"],
    education: ["PsyD, Clinical Psychology, University of St. Thomas", "Postdoctoral fellowship in reproductive psychiatry"],
    summary:
      "Noor Haddad is a licensed psychologist in Minneapolis who treats postpartum depression, perinatal anxiety and birth trauma, often with EMDR.",
    quote: "The birth you had is allowed to matter to you, even if everyone keeps telling you the baby is fine.",
    bio: [
      "I started Ferncroft in 2016 after years on a hospital consult team, where I kept meeting new parents who had been struggling for months before anyone asked how they were sleeping or coping.",
      "Most of the people I see are pregnant or within the first two years after a birth. Some had a frightening delivery and keep replaying it. Others feel flat or furious and can't explain why. We start with what's making the day hardest and build from there.",
      "I use EMDR for birth trauma and CBT tools for intrusive thoughts, which are very common after a baby and very treatable. I also supervise our associate therapists and review the clinical pages on this site.",
    ],
    qa: [
      {
        q: "Do you see people who are still pregnant?",
        a: "Yes. About a third of my clients start during pregnancy, often after a previous hard birth or loss. Starting early gives us time to plan for the weeks after delivery.",
      },
      {
        q: "Can EMDR help with a traumatic birth?",
        a: "Yes. EMDR is a well-studied treatment for trauma, and many parents find the memory of the birth feels less raw after several sessions. We spend the first few meetings on coping skills before any memory work.",
      },
    ],
    photo: { id: "photo-1760543998147-117ae5649c5c", credit: "arthur henrique", creditUrl: "https://unsplash.com/photos/a-professional-woman-in-a-white-suit-smiles-SLd8M9knkGc" },
  },
  {
    slug: "elise-marchetti",
    name: "Elise Marchetti",
    first: "Elise",
    credentials: "MA, LMFT",
    pronouns: "she/her",
    role: "Couples therapist",
    licenseType: "Licensed Marriage and Family Therapist",
    license: "MN LMFT 0000 (sample)",
    accepting: "yes",
    focus: ["couples", "parenting", "postpartum"],
    clients: ["couple", "individual"],
    where: ["st-paul", "virtual"],
    insurance: ["healthpartners", "medica", "private"],
    when: ["new", "evenings"],
    languages: ["English", "Italian"],
    fee: "$210 per 53-minute session, $280 for 80-minute couples sessions",
    approaches: ["Gottman Method", "Emotionally focused therapy (EFT)"],
    certifications: ["Gottman Method Level 2", "Bringing Baby Home educator"],
    education: ["MA, Marriage and Family Therapy, St. Mary's University of Minnesota"],
    summary:
      "Elise Marchetti is a marriage and family therapist in St. Paul who helps couples who keep fighting about sleep, chores and sex after a new baby.",
    quote: "Most couples I meet still like each other. They're just exhausted and keeping score.",
    bio: [
      "A baby changes every system a couple has, from who does bedtime to how you ask for time alone. When the old systems break, small fights start to feel huge.",
      "I work with couples who are expecting, couples with kids under five, and parents who are trying to co-parent well after a split. Sessions are practical. We look at the fight you had on Tuesday, slow it down, and practice a different ending.",
      "I offer 80-minute sessions because couples often need more than 50 minutes to get past the warm-up.",
    ],
    qa: [
      {
        q: "What if my partner isn't sure about therapy?",
        a: "That's common. Many partners agree to one session to see what it's like. I make sure both people get equal airtime, and nobody gets labeled the problem.",
      },
      {
        q: "Do you see couples who are separating?",
        a: "Yes. Some couples come to decide whether to stay together, and some come to learn how to co-parent with less conflict. Both are good reasons to start.",
      },
    ],
    photo: { id: "photo-1580489944761-15a19d654956", credit: "Jake Nackos", creditUrl: "https://unsplash.com/photos/woman-in-white-crew-neck-shirt-smiling-IF9TK5Uy-KI" },
  },
  {
    slug: "owen-lindqvist",
    name: "Owen Lindqvist",
    first: "Owen",
    credentials: "MSW, LICSW",
    pronouns: "he/him",
    role: "Therapist for dads and partners",
    licenseType: "Licensed Independent Clinical Social Worker",
    license: "MN LICSW 0000 (sample)",
    accepting: "yes",
    focus: ["dads", "postpartum", "teens", "parenting"],
    clients: ["individual", "teen"],
    where: ["minneapolis", "virtual"],
    insurance: ["bcbs", "medica", "private"],
    when: ["new", "evenings", "saturdays"],
    languages: ["English"],
    fee: "$190 per 53-minute session",
    approaches: ["Cognitive behavioral therapy (CBT)", "Motivational interviewing", "Family systems"],
    certifications: ["Postpartum Support International training in perinatal mood disorders"],
    education: ["MSW, University of Minnesota"],
    summary:
      "Owen Lindqvist is a clinical social worker in Minneapolis who treats anxiety and low mood in new dads and non-birthing partners, and also sees teens.",
    quote: "About one in ten new dads gets depressed. Most of them call it stress and keep going.",
    bio: [
      "Partners get depressed and anxious after a baby too. It often looks like anger, long hours at work, or a lot of time on the phone. I help dads and non-birthing partners name what's going on and get some footing back.",
      "I also see teens from 13 to 18, usually for anxiety and school stress, and I bring parents in for some sessions so changes stick at home.",
      "Evening and Saturday times make it easier for working parents to keep a steady schedule.",
    ],
    qa: [
      {
        q: "Is postpartum depression in fathers real?",
        a: "Yes. Studies estimate around 8 to 10 percent of fathers have depression in the year after a birth. It's treatable, and starting therapy early tends to help the whole family.",
      },
      {
        q: "Will my teen's sessions be private?",
        a: "Mostly. I explain the limits of privacy on day one, including safety concerns I'd need to share. Parents get general updates, and teens know what I'll pass along before I do.",
      },
    ],
    photo: { id: "photo-1500648767791-00dcc994a43e", credit: "Jurica Koletić", creditUrl: "https://unsplash.com/photos/man-wearing-henley-top-portrait-7YVZYZeITc8" },
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    first: "Priya",
    credentials: "MA, LPCC",
    pronouns: "she/her",
    role: "Fertility and loss therapist",
    licenseType: "Licensed Professional Clinical Counselor",
    license: "MN LPCC 0000 (sample)",
    accepting: "yes",
    focus: ["fertility", "loss", "pregnancy"],
    clients: ["individual", "couple"],
    where: ["st-paul", "virtual"],
    insurance: ["bcbs", "healthpartners", "private"],
    when: ["new"],
    languages: ["English", "Tamil"],
    fee: "$190 per 53-minute session",
    approaches: ["Acceptance and commitment therapy (ACT)", "Grief-focused therapy"],
    certifications: ["Perinatal Mental Health Certification (PMH-C)"],
    education: ["MA, Counseling Psychology, Saint Mary's University of Minnesota"],
    summary:
      "Priya Raman is a licensed counselor in St. Paul who supports people going through infertility, IVF, miscarriage and pregnancy after loss.",
    quote: "You can be hopeful about the next cycle and still grieving the last one. Both get room here.",
    bio: [
      "Fertility treatment can take over a life: the calendar and the two-week waits. I help people keep some of themselves outside the process.",
      "I also work with parents after miscarriage, stillbirth and termination for medical reasons, and with people who are pregnant again after a loss and can't relax into it.",
      "I see couples when both partners want to work on how they're grieving or deciding next steps together.",
    ],
    qa: [
      {
        q: "Should I see a therapist during IVF?",
        a: "Many clinics suggest it, and it can help with decision fatigue and the stress of waiting. You don't need to be in crisis to start. Some clients come for a few sessions around a transfer.",
      },
      {
        q: "Is it normal to feel anxious the whole time I'm pregnant after a loss?",
        a: "Very normal. Anxiety in a pregnancy after loss is common and often eases with support. We work on getting through each milestone without needing to feel calm first.",
      },
    ],
    photo: { id: "photo-1758600587839-56ba05596c69", credit: "Vitaly Gariev", creditUrl: "https://unsplash.com/photos/a-woman-with-glasses-smiles-against-a-gray-background-s3aDHKxHZSc" },
  },
  {
    slug: "jasmine-okafor",
    name: "Jasmine Okafor",
    first: "Jasmine",
    credentials: "MSW, LICSW",
    pronouns: "she/her",
    role: "Perinatal therapist",
    licenseType: "Licensed Independent Clinical Social Worker",
    license: "MN LICSW 0000 (sample)",
    accepting: "yes",
    focus: ["postpartum", "pregnancy", "identity", "birth-trauma"],
    clients: ["individual"],
    where: ["minneapolis", "virtual"],
    insurance: ["medica", "healthpartners", "private", "sliding"],
    when: ["new", "evenings"],
    languages: ["English"],
    fee: "$190 per 53-minute session, reduced fee spots available",
    approaches: ["Internal family systems (IFS) informed", "Cognitive behavioral therapy (CBT)"],
    certifications: ["Perinatal Mental Health Certification (PMH-C)"],
    education: ["MSW, St. Catherine University"],
    summary:
      "Jasmine Okafor is a clinical social worker in Minneapolis who treats postpartum depression and anxiety, with a focus on Black parents and returning to work.",
    quote: "You can love your baby and miss your old life. Saying it out loud is often where things start to shift.",
    bio: [
      "I work with people in pregnancy and the first years of parenting, especially those who feel they have to hold it all together. A lot of my clients are Black mothers who have been dismissed by medical providers and want a therapist who gets that without a long explanation.",
      "We work on mood, sleep, anger and the guilt that comes with all of it. I also help clients plan for going back to work, including what to say to a manager and how to protect pumping time.",
      "I keep two reduced fee spots open each season.",
    ],
    qa: [
      {
        q: "How do I know if it's baby blues or postpartum depression?",
        a: "Baby blues usually ease within about two weeks of birth. If low mood, worry or numbness lasts longer than that, or gets in the way of eating, sleeping or bonding, it's worth a screening and a conversation with a therapist.",
      },
      {
        q: "Can I bring my baby to sessions?",
        a: "Yes. Babies are welcome in session, in person or on video. Feeding, rocking and stepping away are all fine.",
      },
    ],
    photo: { id: "photo-1573496359142-b8d87734a5a2", credit: "Christina @ wocintechchat.com", creditUrl: "https://unsplash.com/photos/shallow-focus-photo-of-woman-in-gray-jacket-0Zx1bDv5BNY" },
  },
  {
    slug: "hannah-brandt",
    name: "Hannah Brandt",
    first: "Hannah",
    credentials: "MA, LMFT",
    pronouns: "she/her",
    role: "Family therapist",
    licenseType: "Licensed Marriage and Family Therapist",
    license: "MN LMFT 0000 (sample)",
    accepting: "waitlist",
    focus: ["parenting", "teens", "couples"],
    clients: ["individual", "couple", "teen"],
    where: ["st-paul", "virtual"],
    insurance: ["bcbs", "medica", "private"],
    when: ["saturdays"],
    languages: ["English", "German"],
    fee: "$200 per 53-minute session",
    approaches: ["Family systems", "Parent-child interaction coaching", "Emotionally focused therapy (EFT)"],
    certifications: ["Circle of Security Parenting facilitator"],
    education: ["MA, Marriage and Family Therapy, University of Minnesota"],
    summary:
      "Hannah Brandt is a marriage and family therapist in St. Paul who helps parents of toddlers and teens with meltdowns and power struggles.",
    quote: "When a kid is struggling, the fastest help usually starts with the adults in the house.",
    bio: [
      "I work with parents who feel like they're yelling more than they want to, and with families where a teen has stopped talking to anyone. We look at patterns across the whole household, since kids often carry stress that started somewhere else.",
      "Some sessions are just the parents. Some include the whole family. I'll suggest a mix in our first meeting.",
      "My Saturday morning times fill quickly, so I keep a short waitlist and call people in order.",
    ],
    qa: [
      {
        q: "Do I need to bring my child to the first session?",
        a: "No. For kids under 12 I usually meet parents first, then decide together whether your child should join. Teens often come to the first session with a parent.",
      },
      {
        q: "How long is your waitlist?",
        a: "It's usually three to five weeks. Our intake coordinator can match you with someone sooner if timing matters more than seeing me.",
      },
    ],
    photo: { id: "photo-1699899657680-421c2c2d5064", credit: "Giorgio Trovato", creditUrl: "https://unsplash.com/photos/a-woman-with-long-blonde-hair-wearing-a-black-shirt-VzusBjHlKM8" },
  },
  {
    slug: "marisol-vega",
    name: "Marisol Vega",
    first: "Marisol",
    credentials: "MA, LPCC",
    pronouns: "she/her",
    role: "Bilingual perinatal therapist",
    licenseType: "Licensed Professional Clinical Counselor",
    license: "MN LPCC 0000 (sample)",
    accepting: "yes",
    focus: ["postpartum", "nicu", "birth-trauma", "pregnancy"],
    clients: ["individual", "couple"],
    where: ["minneapolis", "virtual"],
    insurance: ["medica", "bcbs", "private", "sliding"],
    when: ["new", "saturdays"],
    languages: ["English", "Spanish"],
    fee: "$180 per 53-minute session, reduced fee spots available",
    approaches: ["Trauma-focused CBT", "Mindfulness-based therapy"],
    certifications: ["NICU family support training", "Perinatal Mental Health Certification (PMH-C)"],
    education: ["MA, Clinical Mental Health Counseling, Adler Graduate School"],
    summary:
      "Marisol Vega is a bilingual (English and Spanish) counselor in Minneapolis who supports NICU parents and treats postpartum anxiety and birth trauma.",
    quote: "NICU parents learn medical words fast. Nobody hands you the words for how scary it was.",
    bio: [
      "I spent four years as a counselor on a NICU family support team before joining Ferncroft. I still see many parents whose babies spent days or months in intensive care, during the stay and long after coming home.",
      "I offer therapy in English and Spanish, and many of my clients switch between the two in the same session. That's welcome.",
      "I also see expecting parents who are anxious about a high-risk pregnancy.",
    ],
    qa: [
      {
        q: "¿Ofrecen terapia en español?",
        a: "Sí. Marisol ofrece todas sus sesiones en español o en inglés, en persona en Minneapolis o por video en todo Minnesota.",
      },
      {
        q: "Can I start therapy while my baby is still in the NICU?",
        a: "Yes. Video sessions from the hospital work well, and we keep them flexible around rounds and feeding times.",
      },
    ],
    photo: { id: "photo-1494790108377-be9c29b29330", credit: "Michael Dam", creditUrl: "https://unsplash.com/photos/closeup-photography-of-woman-smiling-mEZ3PoFGs_k" },
  },
  {
    slug: "cal-thompson",
    name: "Cal Thompson",
    first: "Cal",
    credentials: "MSW, LGSW",
    pronouns: "they/them",
    role: "Associate therapist",
    licenseType: "Licensed Graduate Social Worker, supervised by Dr. Noor Haddad, LP",
    license: "MN LGSW 0000 (sample)",
    accepting: "yes",
    focus: ["lgbtq", "fertility", "identity", "postpartum"],
    clients: ["individual", "couple"],
    where: ["virtual"],
    insurance: ["private", "sliding"],
    when: ["new", "evenings"],
    languages: ["English", "ASL (conversational)"],
    fee: "$110 per 53-minute session",
    approaches: ["Narrative therapy", "Acceptance and commitment therapy (ACT)"],
    certifications: ["Gender-affirming care training, Minnesota Transgender Health Coalition (sample)"],
    education: ["MSW, Augsburg University"],
    summary:
      "Cal Thompson is an associate social worker who sees clients by video across Minnesota for LGBTQ+ family building, donor conception and identity changes in early parenthood.",
    quote: "Queer and trans parents usually have to explain their family before they get to talk about it. Here you can skip ahead.",
    bio: [
      "I work with LGBTQ+ people and couples who are building families through donor conception, surrogacy, adoption or pregnancy, and with new parents whose sense of self has shifted in ways they didn't expect.",
      "As an associate therapist, I meet with Dr. Haddad for clinical supervision every week. That's how my rate stays lower while you get two clinicians thinking about your care.",
      "All my sessions are by video, which works well for clients outside the Twin Cities.",
    ],
    qa: [
      {
        q: "What does an associate therapist mean?",
        a: "An associate has finished their master's degree and holds a graduate license while they complete supervised hours toward full licensure. In Minnesota that license is the LGSW. Associates usually charge less and have more openings.",
      },
      {
        q: "Do you take insurance?",
        a: "Not directly. I offer private pay at $110 per session, reduced fee spots, and a superbill you can submit for out-of-network reimbursement.",
      },
    ],
    photo: { id: "photo-1611178204388-1deef70ec66a", credit: "Noah Blaine Clark", creditUrl: "https://unsplash.com/photos/man-in-white-crew-neck-shirt-woODqesB-Eo" },
  },
];

export const getClinician = (slug: string) => clinicians.find((c) => c.slug === slug);

export const reviewer = clinicians[0];

// ----- Quick-start presets ---------------------------------------------------

export const presets: { label: string; set: Partial<Record<FilterKey, string[]>> }[] = [
  { label: "I'm pregnant or just had a baby", set: { focus: ["pregnancy", "postpartum"] } },
  { label: "We're trying to conceive", set: { focus: ["fertility"] } },
  { label: "My partner and I keep fighting", set: { clients: ["couple"] } },
  { label: "I'm a new dad", set: { focus: ["dads"] } },
  { label: "My teen is struggling", set: { clients: ["teen"] } },
  { label: "I need a lower fee", set: { insurance: ["sliding"] } },
];

// ----- Directory FAQ ---------------------------------------------------------

export const faqs = [
  {
    q: "How do I choose the right therapist?",
    a: "Start with what you want help with, then check location and how you'll pay. After that, read a few bios and notice whose way of talking feels easy to you. Research on therapy outcomes keeps finding that a good working relationship with your therapist matters as much as the specific method.",
  },
  {
    q: "What is a perinatal therapist?",
    a: "A perinatal therapist specializes in mental health during trying to conceive, pregnancy and the first years after birth or loss. Many hold the PMH-C (Perinatal Mental Health Certification) from Postpartum Support International, which requires extra training in this period of life.",
  },
  {
    q: "What do LP, LMFT, LICSW and LPCC mean?",
    a: "They're Minnesota license types. LP is a licensed psychologist, LMFT a marriage and family therapist, LICSW an independent clinical social worker, and LPCC a professional clinical counselor. All can provide therapy and diagnose mental health conditions. An LGSW is a graduate social worker practicing under supervision.",
  },
  {
    q: "What if I pick someone and it doesn't feel like a fit?",
    a: "Tell us. Switching therapists within Ferncroft is simple and nobody takes it personally. Your intake notes move with you, so you won't have to start your story over.",
  },
  {
    q: "Can you just match me with someone?",
    a: "Yes. Book a free 15-minute call and our intake coordinator will ask a few questions, then suggest one or two therapists with openings that fit your schedule and insurance. Most people hear back within two business days.",
  },
  {
    q: "Do you take insurance?",
    a: "Most of our therapists are in network with Blue Cross and Blue Shield of Minnesota, HealthPartners or Medica. Check each bio for the plans that clinician takes. We also offer superbills for out-of-network benefits and a small number of reduced fee spots.",
  },
  {
    q: "Is online therapy as effective as in person?",
    a: "For depression and anxiety, studies generally find video therapy works about as well as in-person sessions. Many new parents prefer it because there's no drive and no need for childcare. You need to be in Minnesota during each session.",
  },
];
