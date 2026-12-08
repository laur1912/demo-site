import { bm, faqs, services, states, steps, conditions } from "./content";

const SITE = "https://demos.marketinglmr.com";

export function jsonLd(path: string, withHowTo = false) {
  const url = SITE + path;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalOrganization", "MedicalBusiness"],
        "@id": `${bm.live}/#org`,
        name: bm.name,
        legalName: bm.legalName,
        url: bm.live,
        email: bm.email,
        description: bm.tagline,
        medicalSpecialty: ["Psychiatric", "Obesity medicine"],
        sameAs: [bm.facebook, bm.instagram],
        areaServed: states.map((s) => ({ "@type": "State", name: s.name })),
        availableService: [
          ...services.map((s) => ({ "@type": "MedicalTherapy", name: s.name, description: s.body, url: s.href })),
          { "@type": "MedicalProcedure", name: "Telemedicine visits" },
        ],
        knowsAbout: conditions.map((c) => c.name),
        department: states.map((s) => ({
          "@type": "MedicalClinic",
          "@id": `${bm.live}/#${s.ab.toLowerCase()}`,
          name: `${bm.name} ${s.name}`,
          telephone: s.phone,
          faxNumber: s.fax,
          address: { "@type": "PostalAddress", streetAddress: s.street, addressLocality: s.locality, addressRegion: s.ab, postalCode: s.postal, addressCountry: "US" },
          areaServed: { "@type": "State", name: s.name },
          isAcceptingNewPatients: true,
        })),
        potentialAction: { "@type": "ScheduleAction", target: bm.schedule, name: "Schedule an appointment" },
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: `${bm.name} | Psychiatry & Weight Loss Telemedicine in NM, WA & AZ`,
        about: { "@id": `${bm.live}/#org` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      ...(withHowTo
        ? [
            {
              "@type": "HowTo",
              name: "How to start care at Blissful Minds",
              step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body })),
            },
          ]
        : []),
    ],
  };
}
