import { site } from "@/lib/site";

// Menu and footer links for the whole site. Edit this file to add, remove or
// rename links; the header and footer read everything from here.

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink | { label: string; href?: string; children: NavLink[] };

// Name, phone, email, city and hours come from lib/site.ts so every page agrees.
export const practice = {
  name: site.practiceName,
  shortName: site.practiceName.replace(/\s+Counseling$/, ""),
  subName: "Counseling",
  phone: site.phone,
  phoneHref: "tel:+1" + site.phone.replace(/\D/g, ""),
  email: site.email,
  tagline: `Therapy for individuals and couples in ${site.city} and online across ${site.state}.`,
  visit: [site.address.street, `${site.address.locality}, ${site.address.region} ${site.address.postalCode}`, `Online across ${site.state}`],
  hours: "Mon to Fri, 8am to 7pm",
  copyrightYear: 2026,
};

export const services: NavLink[] = [
  { label: "Anxiety therapy", href: "/services/anxiety-therapy", description: "Worry, panic and overthinking" },
  { label: "Depression therapy", href: "/services/depression-therapy", description: "Low mood, burnout and grief" },
  { label: "Couples therapy", href: "/services/couples-therapy", description: "Communication and reconnection" },
  { label: "Teen therapy", href: "/services/teen-therapy", description: "Ages 13 to 18, with parent check-ins" },
  { label: "Trauma and EMDR", href: "/services/trauma-emdr", description: "EMDR and trauma-focused care" },
];

export const aboutLinks: NavLink[] = [
  { label: "About us", href: "/about" },
  { label: "Our team", href: "/team" },
  { label: "Fees & insurance", href: "/fees-insurance" },
  { label: "FAQ", href: "/faq" },
];

export const mainNav: NavItem[] = [
  { label: "Services", href: "/services", children: [...services, { label: "All services", href: "/services" }] },
  { label: "About", href: "/about", children: aboutLinks },
  { label: "Blog", href: "/blog" },
];

export const primaryCta: NavLink = { label: "Book a consultation", href: "/contact" };

export const sampleBar = {
  text: "This is a sample site made by LMR. Cedar & Pine is not a real practice.",
  link: { label: "See before and after", href: "/compare" },
};

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Anxiety", href: "/services/anxiety-therapy" },
      { label: "Depression", href: "/services/depression-therapy" },
      { label: "Couples", href: "/services/couples-therapy" },
      { label: "Teens", href: "/services/teen-therapy" },
      { label: "Trauma and EMDR", href: "/services/trauma-emdr" },
    ],
  },
  {
    title: "Practice",
    links: [...aboutLinks, { label: "Blog", href: "/blog" }],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
];

export const footerNotes = {
  crisis: "In crisis? Call or text 988 (Suicide & Crisis Lifeline) any time, day or night. For an emergency, call 911.",
  sample: "Sample site by LMR.",
};

export function hasChildren(item: NavItem): item is { label: string; href?: string; children: NavLink[] } {
  return "children" in item;
}

// True when `pathname` is `href` or a page under it ("/" only matches itself).
export function isActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}
