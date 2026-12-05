// Shared practice details for the demo site.
// Placeholder sample practice: swap these values to rebrand every page at once.
export const site = {
  practiceName: "Cedar & Pine Counseling",
  url: "https://demo-site.vercel.app",
  city: "Bellingham, WA",
  state: "Washington",
  clinician: {
    name: "Jordan Avery",
    firstName: "Jordan",
    credentials: "LICSW",
    license: "Licensed in Washington, No. LW 00000000 (placeholder)",
    experience: "20+ years in mental health.",
  },
  phone: "(360) 555-0100",
  email: "hello@cedarandpine.example",
  hours: "Tuesday to Thursday, 9:00 am to 3:00 pm",
};

// Internal routes. Pages that don't exist yet will 404 until their threads ship them.
export const routes = {
  home: "/",
  about: "/about",
  contact: "/contact",
  faq: "/faq",
  couples: "/services/couples-therapy",
  divorce: "/services/divorce-breakup-counseling",
  attachment: "/services/attachment-therapy",
  sexTherapy: "/services/sex-intimacy-therapy",
  bipoc: "/services/bipoc-therapy",
};
