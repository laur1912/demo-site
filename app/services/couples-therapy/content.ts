// Page-local details for the couples therapy page.
// Kept here (not lib/site.ts) so shared-config changes can't break this page.
// Swap to the shared site config once its shape settles.
export const practice = {
  name: "Cedar & Pine Counseling",
  url: "https://demo-site-rho-inky.vercel.app",
  city: "Boulder, CO",
  state: "Colorado",
  hours: "Tuesday to Thursday, 9:00 am to 3:00 pm",
};

export const clinician = {
  name: "Jordan Avery",
  firstName: "Jordan",
  credentials: "LCSW",
  experience: "20+ years in mental health.",
  license: "Licensed in Colorado, No. 0000000 (placeholder)",
};

export const routes = {
  home: "/",
  about: "/about",
  contact: "/contact",
  faq: "/faq",
  couples: "/services/couples-therapy",
};
