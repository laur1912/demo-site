// Two Larks Counseling: a made-up Columbus, OH group practice used only by the
// "service page three ways" comparison. Everything here is sample data.

export const practice = {
  oldName: "Two Larks Counseling Group",
  name: "Two Larks Counseling",
  short: "Two Larks",
  url: "https://demo-site-rho-inky.vercel.app",
  phone: "(614) 555-0172",
  phoneHref: "tel:+16145550172",
  email: "hello@twolarks.example",
  street: "818 N High St, Suite 204",
  city: "Columbus",
  region: "OH",
  postal: "43215",
  hours: "Monday to Thursday 8 am to 8 pm, Friday 8 am to 5 pm, Saturday 9 am to 1 pm",
  hoursSpec: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "20:00" },
    { days: ["Friday"], opens: "08:00", closes: "17:00" },
    { days: ["Saturday"], opens: "09:00", closes: "13:00" },
  ],
  selfPay: 140,
  nearby: ["Clintonville", "German Village", "Grandview Heights", "Upper Arlington", "Westerville", "Dublin"],
};

export const routes = {
  hub: "/compare/service",
  before: "/compare/service/before",
  newLook: "/compare/service/new-look",
  aeo: "/compare/service/aeo",
};

// Sample in-network list. Real plans that are common in Ohio, shown as text only
// (no carrier logos). A real build would pull this from the practice's billing team.
export const insurance: { name: string; kind: "Commercial" | "Medicaid" | "Medicare" | "Military & EAP" }[] = [
  { name: "Aetna", kind: "Commercial" },
  { name: "Anthem Blue Cross and Blue Shield", kind: "Commercial" },
  { name: "Cigna and Evernorth", kind: "Commercial" },
  { name: "UnitedHealthcare", kind: "Commercial" },
  { name: "Optum", kind: "Commercial" },
  { name: "Medical Mutual", kind: "Commercial" },
  { name: "Humana", kind: "Commercial" },
  { name: "Oscar Health", kind: "Commercial" },
  { name: "Ambetter from Buckeye Health Plan", kind: "Commercial" },
  { name: "OSU Health Plan", kind: "Commercial" },
  { name: "CareSource", kind: "Medicaid" },
  { name: "Buckeye Health Plan", kind: "Medicaid" },
  { name: "Molina Healthcare of Ohio", kind: "Medicaid" },
  { name: "AmeriHealth Caritas Ohio", kind: "Medicaid" },
  { name: "Anthem Medicaid", kind: "Medicaid" },
  { name: "Humana Healthy Horizons in Ohio", kind: "Medicaid" },
  { name: "UnitedHealthcare Community Plan", kind: "Medicaid" },
  { name: "Original Medicare", kind: "Medicare" },
  { name: "Aetna Medicare Advantage", kind: "Medicare" },
  { name: "Humana Medicare Advantage", kind: "Medicare" },
  { name: "UnitedHealthcare Medicare Advantage", kind: "Medicare" },
  { name: "TRICARE East", kind: "Military & EAP" },
  { name: "ComPsych EAP", kind: "Military & EAP" },
  { name: "Magellan EAP", kind: "Military & EAP" },
];

export const clinicians = [
  {
    id: "renata-okafor",
    name: "Renata Okafor",
    creds: "LIMFT",
    role: "Clinical director",
    methods: "Emotionally Focused Therapy, Gottman Method Level 3",
    bio: "Fifteen years with couples, from first-year newlyweds to partners forty years in.",
    hue: "#b8573a",
  },
  {
    id: "theo-brandt",
    name: "Theo Brandt",
    creds: "LPCC-S",
    role: "Couples and men's therapist",
    methods: "Gottman Method, discernment counseling",
    bio: "Works with couples deciding whether to stay, and with partners after an affair.",
    hue: "#7c8a6a",
  },
  {
    id: "marisol-vega",
    name: "Marisol Vega",
    creds: "LISW-S",
    role: "Bilingual couples therapist",
    methods: "EFT, Prepare/Enrich premarital",
    bio: "Sees couples in English and Spanish, including premarital and blended families.",
    hue: "#c99343",
  },
];

export const reviewer = clinicians[0];
