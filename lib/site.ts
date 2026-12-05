// Shared practice details for the demo site.
// Placeholder sample practice: swap these values to rebrand every page at once.
export const site = {
  practiceName: "Cedar & Pine Counseling",
  url: "https://demo-site.vercel.app",
  city: "Boulder, CO",
  state: "Colorado",
  address: { street: "1520 Pearl St, Suite 3", locality: "Boulder", region: "CO", postalCode: "80302" },
  clinician: {
    name: "Jordan Avery",
    firstName: "Jordan",
    credentials: "LICSW",
    license: "Licensed in Washington, No. LW 00000000 (placeholder)",
    experience: "20+ years in mental health.",
  },
  phone: "(303) 555-0148",
  email: "hello@cedarandpine.example",
  hours: "Monday to Friday, 8:00 am to 7:00 pm",
};

// Internal routes. Pages that don't exist yet will 404 until their threads ship them.
export const routes = {
  home: "/",
  about: "/about",
  contact: "/contact",
  faq: "/faq",
  services: "/services",
  anxiety: "/services/anxiety-therapy",
  depression: "/services/depression-therapy",
  couples: "/services/couples-therapy",
  teen: "/services/teen-therapy",
  trauma: "/services/trauma-emdr",
  team: "/team",
  fees: "/fees-insurance",
  blog: "/blog",
  privacy: "/privacy",
  compare: "/compare",
  // Older couples-page links, not in the page map yet:
  divorce: "/services/divorce-breakup-counseling",
  attachment: "/services/attachment-therapy",
  sexTherapy: "/services/sex-intimacy-therapy",
  bipoc: "/services/bipoc-therapy",
};
