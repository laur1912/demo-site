// Page-local brand for the couples therapy example.
// Each page on this site is its own brand example. This one follows the Divi export
// (DC_LBT Couples), with a made-up practice name and placeholder clinician details
// so the real therapist's name, license and contact info stay off the demo.
export const practice = {
  name: "Tidewater Therapy",
  brandWord: "Tidewater",
  url: "https://demo-site-rho-inky.vercel.app",
  city: "Bellingham, WA",
  state: "Washington",
  hours: "Tuesday to Thursday, 9:00 am to 3:00 pm",
  hoursShort: "Tue to Thu, 9 am to 3 pm",
  phone: "(360) 555-0100",
  email: "hello@tidewater.example",
  tagline: "Somatic, relational therapy for couples and individuals in Bellingham, WA and online.",
};

export const clinician = {
  name: "Jordan Avery",
  firstName: "Jordan",
  credentials: "LICSW",
  experience: "20+ years in mental health.",
  license: "Licensed in Washington, No. 00000000 (placeholder)",
};

// This brand has a single page, so its links point to sections on the page.
export const routes = {
  home: "#top",
  about: "#who",
  contact: "#contact",
  faq: "#faq",
  couples: "/services/couples-therapy",
};
