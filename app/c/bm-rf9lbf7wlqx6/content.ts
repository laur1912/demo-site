// Blissful Minds demo content. Facts come from blissfulnm.com and the
// "Blissful Minds - Revamp 2026" Divi export. Condition blurbs and FAQ answers
// are draft copy for client review.

export const BASE = "/c/bm-rf9lbf7wlqx6";

export const bm = {
  name: "Blissful Minds",
  legalName: "Blissful Minds LLC",
  live: "https://blissfulnm.com",
  email: "admin@blissfulnm.com",
  schedule: "https://patientportal.advancedmd.com/153986/onlineintake/demographic",
  contact: "https://blissfulnm.com/contact/",
  about: "https://blissfulnm.com/about/",
  newPatients: "https://blissfulnm.com/new-patients/",
  currentPatients: "https://blissfulnm.com/current-patients/",
  blog: "https://blissfulnm.com/blog/",
  privacy: "https://blissfulnm.com/privacy-policy-2/",
  facebook: "https://www.facebook.com/profile.php?id=100087501944594",
  instagram: "https://www.instagram.com/blissfulmindsllc/",
  tagline:
    "The leader in psychiatry and weight loss that is reforming minds, changing the narrative and enriching lives through telemedicine in New Mexico, Washington and Arizona.",
};

export const services = [
  {
    key: "psych",
    name: "Psychiatry-Mental Health",
    short: "Psychiatry",
    ages: "Ages 14–69",
    body: "Using a personalized combination of medications and psychotherapy which have proven effective in improving patient outcomes and quality of life.",
    href: "https://blissfulnm.com/psychiatric-services-for-mental-health/",
  },
  {
    key: "wt",
    name: "Weight Loss",
    short: "Weight loss",
    ages: "Ages 18–60",
    body: "Certified health and nutrition experts providing individualized plans using prescribed lifestyle changes and medications to meet your weight loss goals.",
    href: "https://blissfulnm.com/weight-loss-medication/",
  },
] as const;

export type State = {
  ab: string;
  name: string;
  city: string;
  tz: string;
  street: string;
  locality: string;
  postal: string;
  phone: string;
  fax: string;
};

export const states: State[] = [
  { ab: "NM", name: "New Mexico", city: "Albuquerque", tz: "America/Denver", street: "10409 Montgomery Pkwy NE #202b", locality: "Albuquerque", postal: "87111", phone: "(505) 910-4070", fax: "(505) 910-4587" },
  { ab: "WA", name: "Washington", city: "Spokane", tz: "America/Los_Angeles", street: "425 W. 2nd Avenue, Suite #106", locality: "Spokane", postal: "99201", phone: "(509) 209-9175", fax: "(509) 209-9286" },
  { ab: "AZ", name: "Arizona", city: "Scottsdale", tz: "America/Phoenix", street: "9700 N. 91st St. #A-115", locality: "Scottsdale", postal: "85258", phone: "(480) 692-5387", fax: "(480) 692-5398" },
];

export const benefits = [
  { icon: "video", text: "User friendly video calls for appointments from the comfort of your home" },
  { icon: "cert", text: "Highly trained professionals certified and experienced in family medicine and psychiatric mental health" },
  { icon: "clock", text: "After-hours, weekend availability, & same-day scheduling for patient appointments" },
  { icon: "chat", text: "Direct access to your healthcare provider via our patient portal" },
  { icon: "tag", text: "Affordable rates for our services" },
  { icon: "plan", text: "Individualized plans to meet your needs" },
] as const;

export type Condition = { name: string; group: string; body: string; href?: string };

export const conditions: Condition[] = [
  { name: "Obesity", group: "Weight", body: "Weight that affects your health, energy or confidence. Our weight loss program pairs prescribed lifestyle changes with medication when appropriate, for patients aged 18 to 60.", href: services[1].href },
  { name: "Depressive disorders", group: "Mood", body: "Persistent sadness, emptiness or loss of interest that makes everyday life feel heavy. We combine medication and psychotherapy to help lift the weight." },
  { name: "Anxiety disorders", group: "Anxiety & stress", body: "Worry or nervousness that feels constant or out of proportion. Treatment focuses on easing symptoms so you can feel steady again." },
  { name: "Phobias", group: "Anxiety & stress", body: "Intense fear of a specific situation or thing that leads you to avoid it. Care helps reduce that fear so it stops shaping your choices." },
  { name: "Panic disorders", group: "Anxiety & stress", body: "Sudden waves of intense fear with physical symptoms like a racing heart or shortness of breath. We help you understand, manage and reduce panic attacks." },
  { name: "Personality disorders", group: "Mood", body: "Long-standing patterns in how you think, feel and relate to others that cause distress. Thoughtful, ongoing care supports healthier patterns over time." },
  { name: "Impulsive disorders", group: "Focus & behavior", body: "Difficulty resisting urges or actions that cause problems in your life. Treatment builds control and addresses what’s driving the impulses." },
  { name: "Addiction disorders (opioids & alcohol)", group: "Substance use", body: "Struggles with opioid or alcohol use, treated with compassion and without judgement. Your plan is built around your recovery goals." },
  { name: "Bipolar disorders", group: "Mood", body: "Shifts between high-energy and low periods that disrupt daily life. Careful medication management and follow-up help you find a more stable rhythm." },
  { name: "Premenstrual dysphoric disorder", group: "Life stages", body: "Severe mood symptoms in the days before your period that go beyond typical PMS. We help you get relief and feel more like yourself all month." },
  { name: "Perimenopausal & menopausal disorders", group: "Life stages", body: "Mood changes, anxiety or sleep disruption tied to hormonal transitions. Care supports your mental health through this stage of life." },
  { name: "Postpartum depression", group: "Life stages", body: "Sadness, anxiety or exhaustion after having a baby that doesn’t lift. Gentle, timely treatment helps you care for yourself and your family." },
  { name: "ADHD", group: "Focus & behavior", body: "Trouble with focus, organization or restlessness that affects school, work or home. Evaluation and treatment help you focus and follow through." },
  { name: "Obsessive compulsive disorders", group: "Anxiety & stress", body: "Unwanted, repeating thoughts and the urge to perform rituals to ease them. Treatment helps loosen that cycle." },
  { name: "Sleep disorders", group: "Focus & behavior", body: "Trouble falling or staying asleep, or rest that never feels restorative. We look at what’s behind it and build a plan for better sleep." },
  { name: "PTSD", group: "Anxiety & stress", body: "Lingering distress, flashbacks or hypervigilance after a traumatic experience. Our approach moves at your pace and respects your story." },
  { name: "Acute stress disorders", group: "Anxiety & stress", body: "Intense reactions in the weeks following a frightening or overwhelming event. Early support can help you recover and regain your footing." },
  { name: "Adjustment disorders", group: "Life stages", body: "Difficulty coping with a major life change such as a move, loss or new role. Care helps you adapt and move forward." },
];

export const conditionGroups = ["Mood", "Anxiety & stress", "Focus & behavior", "Life stages", "Substance use", "Weight"];

export type Match = { key: string; label: string; service: string; title: string; body: string; points: string[] };

export const matches: Match[] = [
  { key: "anx", label: "Feeling anxious", service: "Psychiatry-Mental Health", title: "Anxiety care that calms the noise", body: "Your provider will talk through what you’re feeling and build a personalized combination of medication and psychotherapy.", points: ["Services for ages 14–69", "Video visits from the comfort of home", "Direct provider access via the patient portal"] },
  { key: "low", label: "Low or down", service: "Psychiatry-Mental Health", title: "Support for depression, at your pace", body: "Medication and psychotherapy proven effective in improving outcomes and quality of life, adjusted as you heal.", points: ["Services for ages 14–69", "After-hours & same-day scheduling", "Care without shame or judgement"] },
  { key: "focus", label: "Can’t focus", service: "Psychiatry-Mental Health", title: "ADHD evaluation and treatment", body: "A provider reviews your history and builds a plan to help you focus, finish and feel less scattered.", points: ["Services for ages 14–69", "Medication management", "Individualized plans to meet your needs"] },
  { key: "mood", label: "Big mood swings", service: "Psychiatry-Mental Health", title: "Steady care for bipolar disorders", body: "Careful medication management and regular follow-ups to help you find a more stable rhythm.", points: ["Services for ages 14–69", "Weekend availability", "Direct provider access"] },
  { key: "past", label: "Hard memories", service: "Psychiatry-Mental Health", title: "Care for PTSD and stress disorders", body: "Trauma-informed treatment that combines medication and psychotherapy support, at your pace.", points: ["Services for ages 14–69", "Private video visits", "Care without stigma"] },
  { key: "sub", label: "Substance use", service: "Psychiatry-Mental Health", title: "Recovery without judgement", body: "Compassionate support for opioid and alcohol addiction, with a plan built around your goals.", points: ["Services for ages 14–69", "Confidential telemedicine", "Ongoing provider access"] },
  { key: "life", label: "Life changes", service: "Psychiatry-Mental Health", title: "Support through big transitions", body: "From postpartum to perimenopause to a major life change, care that meets you where you are.", points: ["Services for ages 14–69", "Video visits from home", "Individualized plans"] },
  { key: "wt", label: "Weight goals", service: "Weight Loss", title: "A weight loss plan made for you", body: "Certified health and nutrition experts providing individualized plans using prescribed lifestyle changes and medications.", points: ["Services for ages 18–60", "Individualized plans", "Affordable rates"] },
  { key: "unsure", label: "Not sure yet", service: "Start with a conversation", title: "Let’s figure it out together", body: "Book a visit and talk it through. Your provider will help you decide on the right path.", points: ["Mental health, weight loss or both", "Same-day scheduling", "No pressure or judgement"] },
];

export const reviews = [
  { who: "Patient, Google review", text: "Dr. Ojo, Jennifer and Leonard have been amazing in helping me along my mental health journey. Having assistance in psychiatric medication to pair with the therapy I was doing has made an incredible difference in my ability to function in day to day life. I struggled most of my life with symptoms of depression and anxiety that felt unmanageable, and Dr. Ojo was very attentive in asking my questions about my symptoms and making sure she found the right medications for me. Jennifer and Leonard are wonderful at assisting me when I have admin questions and they respond lightning fast. Thank you to the team at Blissful Minds for helping me feel more confident in my mental health journey! 🌻", pull: "An incredible difference in my ability to function in day to day life." },
  { who: "Patient, Google review", text: "Is it possible to give this place 10 stars? Leonard is so fantastic. He was so kind, polite, helpful & patient with w/ my numerous questions when I first called. Dr. Tolu is a wonderful Dr. I’ve just had one session so far, but felt very at ease sharing things w/ her that were deeply personal. She answered my questions & was able to diagnose/start me on meds that are actually working. I also love how streamlined everything is. You submit the required forms online, appts are by video (was able to use my iPhone) & then any prescriptions are called directly into the pharmacy. You also don’t need to wait long for an appt. which is crucial. Great place all around!", pull: "Is it possible to give this place 10 stars?" },
  { who: "Patient, Google review", text: "Dr. Aje Omokore took my concerns about ADHD seriously and didn't just brush me off like others did. I appreciate how informative she is and I feel confident that I am finally getting the right help.", pull: "Took my concerns about ADHD seriously." },
  { who: "Patient, Google review", text: "Outstanding employees, Jennifer and Leonard are such truly wonderful people. They attend to all my needs and answer any questions that I have in a jiffy. They’re quick, easy going, and so polite. Truly makes my life easier and the process of everything smoother as well. Dr. Ojo is such a wonderful Doctor, she really cares about her patients and tries her best to help their needs. If you need a Psychiatrist ask for Dr. Ojo!!! You won’t regret it. I can assure you that this practice is the best out there.", pull: "If you need a Psychiatrist ask for Dr. Ojo!!!" },
  { who: "Patient, Google review", text: "I have been with blissful minds for about a year now... My Dr. Aje-omokore is amazing! She keeps my mental health at top priority! Not to mention it is so convenient doing it all through telemedicine. Always on time and I do appreciate the team finding the appropriate combination of therapy and medicine so I can live my daily life the best it can be! Another amazing aspect is their availability (Leonard the receptionist amazing*) so if I have any questions or concerns they are very quick to respond! They are the real deal and are truly Lifesavers!", pull: "So convenient doing it all through telemedicine." },
  { who: "Patient, Google review", text: "Blissful Minds is a wonderful tele-health set up!! I've been so impressed with Omotolu and her lovely staff. They have responded quickly, answer texts when I have questions, and have been nothing but GREAT service!!", pull: "A wonderful tele-health set up!!" },
];

export const steps = [
  { title: "Fill out the online intake", body: "Send your details through the secure patient portal. It takes a few minutes and you can do it from your phone." },
  { title: "Meet your provider by video", body: "Your first visit happens on a video call from home. A smartphone works fine. Same-day, after-hours and weekend times are available." },
  { title: "Get a plan built for you", body: "Your provider recommends a personalized mix of medication and psychotherapy, or a weight loss plan with prescribed lifestyle changes and medication." },
  { title: "Prescriptions go to your pharmacy", body: "Any prescriptions are sent straight to the pharmacy you choose, and you can message your provider through the portal between visits." },
];

export const faqs = [
  { q: "Where does Blissful Minds offer care?", a: "Blissful Minds offers psychiatry and weight loss care by telemedicine to patients in New Mexico, Washington and Arizona. The practice has offices in Albuquerque, Spokane and Scottsdale." },
  { q: "What ages does Blissful Minds treat?", a: "Psychiatry-mental health services are available for patients aged 14 to 69. The weight loss program is available for patients aged 18 to 60." },
  { q: "How do telemedicine visits work?", a: "You complete the intake forms online, then meet your provider on a secure video call from home. A smartphone works. Any prescriptions are sent directly to your pharmacy." },
  { q: "How soon can I get an appointment?", a: "Blissful Minds offers same-day scheduling along with after-hours and weekend availability, so most new patients do not wait long for a first visit." },
  { q: "Do you treat ADHD, anxiety and depression?", a: "Yes. Providers treat ADHD, anxiety, depression, bipolar disorders, PTSD, panic disorders, OCD, sleep disorders, postpartum depression, perimenopausal mood changes, addiction to opioids and alcohol, and more." },
  { q: "Is treatment only medication?", a: "No. Psychiatric care uses a personalized combination of medication and psychotherapy, adjusted over time based on how you are doing." },
  { q: "Does Blissful Minds prescribe weight loss medication?", a: "Yes. Certified health and nutrition experts build individualized weight loss plans that combine prescribed lifestyle changes with medication when it is appropriate." },
  { q: "How do I reach my provider between visits?", a: "Current patients have direct access to their provider through the patient portal. You can also call the office line for your state." },
];

export const photos = {
  daisies: { src: "https://images.unsplash.com/photo-1639148865311-b9f989727012", alt: "" },
  tea: { src: "https://images.unsplash.com/photo-1789654498624-410561c4835e", alt: "Person holding a ceramic mug beside monstera leaves" },
  shore: { src: "https://images.unsplash.com/photo-1762623930916-4bdcd8dd475d", alt: "Woman in a white dress standing in ocean waves" },
  phone: { src: "https://images.unsplash.com/photo-1758525223131-e04f5bee84d9", alt: "Woman talking on the phone and holding a coffee outdoors" },
  meadow: { src: "https://images.unsplash.com/photo-1766049882204-ccda1e2e69e9", alt: "" },
  mug: { src: "https://images.unsplash.com/photo-1581583411335-b3889bba7ee5", alt: "Smiling woman holding a white ceramic mug" },
};
