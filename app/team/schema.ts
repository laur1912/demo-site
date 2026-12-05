import { site } from "@/lib/site";
import { basePath, brand, clinicians, reviewer, type Clinician } from "./data";

export const teamUrl = `${site.url}${basePath}`;
export const clinicId = `${teamUrl}#practice`;
export const personId = (c: Clinician) => `${teamUrl}/${c.slug}#person`;

export const clinicNode = {
  "@type": ["MedicalClinic", "MedicalBusiness"],
  "@id": clinicId,
  name: brand.fullName,
  url: teamUrl,
  telephone: brand.phone,
  email: brand.email,
  medicalSpecialty: "Psychiatric",
  priceRange: "$110 to $240 per session",
  currenciesAccepted: "USD",
  paymentAccepted: "Credit card, HSA, FSA, insurance",
  openingHours: ["Mo-Fr 08:00-20:00", "Sa 09:00-13:00"],
  areaServed: { "@type": "State", name: "Minnesota" },
  location: brand.offices.map((o) => ({
    "@type": "Place",
    name: `${brand.name} ${o.city}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: o.street,
      addressLocality: o.city,
      addressRegion: "MN",
      postalCode: o.zip,
      addressCountry: "US",
    },
  })),
  employee: clinicians.map((c) => ({ "@id": personId(c) })),
};

export function personNode(c: Clinician) {
  return {
    "@type": "Person",
    "@id": personId(c),
    name: c.name.replace(/^Dr\. /, ""),
    honorificPrefix: c.name.startsWith("Dr.") ? "Dr." : undefined,
    honorificSuffix: c.credentials,
    jobTitle: c.licenseType,
    description: c.summary,
    url: `${teamUrl}/${c.slug}`,
    image: `https://images.unsplash.com/${c.photo.id}?w=720&h=792&fit=crop&crop=faces&q=70&auto=format`,
    worksFor: { "@id": clinicId },
    workLocation: c.where
      .filter((w) => w !== "virtual")
      .map((w) => {
        const o = brand.offices.find((x) => x.id === w)!;
        return { "@type": "Place", name: `${brand.name} ${o.city}`, address: `${o.street}, ${o.city}, MN ${o.zip}` };
      }),
    knowsAbout: [...c.approaches],
    knowsLanguage: c.languages,
    alumniOf: c.education.map((e) => ({ "@type": "EducationalOrganization", name: e.split(", ").slice(-1)[0] })),
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: c.licenseType,
        recognizedBy: { "@type": "Organization", name: "State of Minnesota" },
      },
      ...c.certifications.map((name) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name,
      })),
    ],
  };
}

export const reviewerRef = { "@id": personId(reviewer) };
