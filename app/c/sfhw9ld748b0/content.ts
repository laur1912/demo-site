// Avena Psychological Services: home page demo content.
// Facts come from avenapsych.com (Dec 2026). Copy is rewritten to be warmer,
// per Jolie's Loom notes. Private client demo: not listed in lib/gallery.ts.

export const avena = {
  name: "Avena Psychological Services",
  short: "Avena",
  liveSite: "https://avenapsych.com",
  phone: "212-906-4495",
  phoneHref: "tel:+12129064495",
  email: "therapy@avenapsych.com",
  emailHref: "mailto:therapy@avenapsych.com",
  address: { street: "99 Wall Street #4424", city: "New York", region: "NY", zip: "10005" },
  instagram: "https://www.instagram.com/avena_psych/",
  facebook: "https://www.facebook.com/profile.php?id=100086190888688",
  heroVideo: "https://avenapsych.com/wp-content/uploads/2024/05/Untitled-design-63.mp4",
};

export const unsplash = (id: string, w = 1600, h?: number) =>
  `https://images.unsplash.com/${id}?w=${w}${h ? `&h=${h}&fit=crop` : ""}&q=70&auto=format`;

export const photos = {
  heroPoster: "photo-1639059285993-0b811a4afd39", // woman crossing a Manhattan street
  couch: "photo-1524508762098-fd966ffb6ef9", // woman on the floor by the couch with a laptop
  skyline: "photo-1518235506717-e1ed3306a89b", // NYC skyline from Hoboken at golden hour
  sofa: "photo-1573496800440-5c9c48a8d0f0", // woman on a sofa with a laptop
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Therapy Services", href: "#services" },
  { label: "Insurance", href: "#insurance" },
  { label: "How it works", href: "#start" },
  { label: "FAQ", href: "#faq" },
];

export const ticker = [
  "Virtual therapy across New York and New Jersey",
  "New clients usually start within a week",
  "In-network with Aetna, BCBS and UnitedHealthcare",
  "LGBTQIA+ affirming",
  "Individual, couples and group therapy",
  "Private pay welcome",
];

export type Category = "format" | "concern" | "identity";
export type Icon =
  | "person" | "couple" | "group" | "cloud" | "wave" | "link" | "heart"
  | "globe" | "path" | "shield" | "leaf" | "drop";

export const specialties: { name: string; blurb: string; cat: Category; icon: Icon }[] = [
  { name: "Individual Therapy", blurb: "An hour that belongs to you, every week.", cat: "format", icon: "person" },
  { name: "Couples Therapy", blurb: "For partners ready to fight less and talk more.", cat: "format", icon: "couple" },
  { name: "Group Therapy", blurb: "Find out how many people get it.", cat: "format", icon: "group" },
  { name: "Depression", blurb: "Support for the gray stretches and the heavy mornings.", cat: "concern", icon: "cloud" },
  { name: "Anxiety & Stress", blurb: "For the 3 a.m. thoughts and the overbooked calendar.", cat: "concern", icon: "wave" },
  { name: "Relationships", blurb: "Family, friends, dating and the people in between.", cat: "concern", icon: "link" },
  { name: "LGBTQIA+ Therapy", blurb: "Affirming care from clinicians who get it.", cat: "identity", icon: "heart" },
  { name: "Cultural Identity", blurb: "Room to sort out where you come from and who you are now.", cat: "identity", icon: "globe" },
  { name: "Life Transitions", blurb: "New job, new city, new chapter, same you.", cat: "concern", icon: "path" },
  { name: "First Responders", blurb: "Care for the people who show up for everyone else.", cat: "identity", icon: "shield" },
  { name: "Trauma Therapy", blurb: "Steady, careful work at a pace you set.", cat: "concern", icon: "leaf" },
  { name: "Substance Use", blurb: "Judgment-free help with your relationship to substances.", cat: "concern", icon: "drop" },
];

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "format", label: "Ways to meet" },
  { id: "concern", label: "What you're facing" },
  { id: "identity", label: "Who you are" },
];

export const insurance: { id: string; name: string; status: "in" | "via" | "private"; detail: string }[] = [
  { id: "aetna", name: "Aetna", status: "in", detail: "We're in-network with Aetna. Send us your member ID and we'll confirm your coverage before your first session." },
  { id: "bcbs", name: "Blue Cross Blue Shield", status: "in", detail: "We're in-network with Blue Cross Blue Shield. We'll check your specific plan for you so there are no billing surprises." },
  { id: "uhc", name: "UnitedHealthcare", status: "in", detail: "We're in-network with UnitedHealthcare. That contract also covers Optum, Oscar, Oxford and UMR plans." },
  { id: "optum", name: "Optum", status: "via", detail: "Optum plans are covered through our UnitedHealthcare contract, so you're in-network with us." },
  { id: "oscar", name: "Oscar", status: "via", detail: "Oscar plans are covered through our UnitedHealthcare contract, so you're in-network with us." },
  { id: "oxford", name: "Oxford", status: "via", detail: "Oxford plans are covered through our UnitedHealthcare contract, so you're in-network with us." },
  { id: "umr", name: "UMR", status: "via", detail: "UMR plans are covered through our UnitedHealthcare contract, so you're in-network with us." },
  { id: "private", name: "Private pay", status: "private", detail: "Rather not use insurance, or your plan isn't listed? Private pay works too. Ask us about current rates and we'll walk you through your options." },
];

export const steps = [
  { title: "Say hello", body: "Call, email or send the short form. Someone from our team gets back to you to set up a consultation." },
  { title: "Get matched", body: "We talk through what's going on and pair you with a clinician who fits your needs and your schedule." },
  { title: "Log on from anywhere", body: "Join by secure video from your couch, your car or a quiet corner at work, anywhere in New York or New Jersey." },
];

export const quickAnswers = [
  { q: "Does Avena take insurance?", a: "Yes. Avena is in-network with Aetna, Blue Cross Blue Shield and UnitedHealthcare, which also covers Optum, Oscar, Oxford and UMR plans. Private pay is welcome." },
  { q: "How soon can I start therapy?", a: "Most new clients have their first session within one week of reaching out." },
  { q: "Is therapy at Avena in person?", a: "All sessions are by secure video. You need to be in New York or New Jersey at the time of your session." },
  { q: "Who does Avena work with?", a: "Adults, couples and groups, with specialties in anxiety, depression, trauma, relationships, LGBTQIA+ care, cultural identity and first responders." },
];

export const faqs = [
  { q: "Do you take my insurance?", a: "We're in-network with Aetna, Blue Cross Blue Shield and UnitedHealthcare. UnitedHealthcare also covers Optum, Oscar, Oxford and UMR plans. Not sure about yours? Send us your member ID and we'll check for you." },
  { q: "Where do sessions happen?", a: "Every session is by secure video. You just need to be located in New York or New Jersey at the time of your appointment." },
  { q: "How fast can I get an appointment?", a: "We usually have openings for new clients within one week." },
  { q: "Do you offer couples and group therapy?", a: "Yes. Along with individual therapy, we see couples and run therapy groups. Ask us which groups are open right now." },
  { q: "What else does Avena offer besides therapy?", a: "We also provide psychological assessments and clinical supervision for clinicians in training, plus media services for outlets looking for expert commentary." },
  { q: "What if I need help right now?", a: "If you're in crisis, call or text 988 to reach the Suicide and Crisis Lifeline, or call 911. Our team can't provide emergency services." },
];
