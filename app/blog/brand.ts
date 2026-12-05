import type { AuthorKey } from "./posts/types";

// Saltbox Counseling: a made-up Portland, Maine group practice used only for the
// blog example. Nothing here is shared with the other gallery brands.
export const brand = {
  name: "Saltbox Counseling",
  journal: "The Saltbox Journal",
  tagline: "Therapy for real life in Portland, Maine",
  phone: "(207) 555-0136",
  phoneHref: "tel:+12075550136",
  email: "hello@saltbox.example",
  street: "48 Fore Street, Suite 2",
  city: "Portland",
  region: "ME",
  zip: "04101",
  hours: "Mon to Thu 8 am to 8 pm, Fri 8 am to 3 pm",
  basePath: "/blog",
};

export type Person = {
  key: AuthorKey;
  name: string;
  credentials: string;
  role: string;
  bio: string;
  knowsAbout: string[];
};

export const people: Record<AuthorKey, Person> = {
  imani: {
    key: "imani",
    name: "Imani Brooks",
    credentials: "PsyD",
    role: "Licensed Psychologist and Clinical Director",
    bio: "Dr. Brooks works with adults on anxiety, loneliness and relationship stress, and she trains our clinicians on technology and mental health.",
    knowsAbout: ["Anxiety", "Loneliness", "Relationships", "Digital mental health"],
  },
  rosa: {
    key: "rosa",
    name: "Rosa Delgado",
    credentials: "LCPC, PMH-C",
    role: "Licensed Clinical Professional Counselor",
    bio: "Rosa holds the perinatal mental health certification (PMH-C) and sees parents from pregnancy through the first years, in person and by telehealth.",
    knowsAbout: ["Perinatal mental health", "Postpartum depression", "Postpartum anxiety", "Parenting stress"],
  },
  theo: {
    key: "theo",
    name: "Theo Lindqvist",
    credentials: "LCSW",
    role: "Licensed Clinical Social Worker",
    bio: "Theo uses behavioral activation and CBT with clients managing depression, ADHD and burnout, and he likes a walking session when the weather allows.",
    knowsAbout: ["Depression", "ADHD", "Behavioral activation", "CBT"],
  },
};
