import { anchor, faqs, services, team, ocdGroup } from "./content";

export function anchorJsonLd(pageUrl: string, description: string) {
  const org = `${anchor.liveSite}/#practice`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalOrganization", "ProfessionalService"],
        "@id": org,
        name: anchor.name,
        alternateName: anchor.short,
        url: anchor.liveSite,
        description,
        telephone: "+1-312-471-9558",
        email: anchor.email,
        medicalSpecialty: "Psychiatric",
        isAcceptingNewPatients: true,
        areaServed: anchor.states.map((name) => ({ "@type": "State", name })),
        availableChannel: { "@type": "ServiceChannel", name: "Online therapy (secure video)" },
        paymentAccepted: "Aetna, Blue Cross Blue Shield, UnitedHealthcare, Cigna, TRICARE, Medicare, CHAMPVA, self-pay",
        priceRange: "$125 self-pay per session",
        sameAs: [anchor.instagram],
        numberOfEmployees: { "@type": "QuantitativeValue", value: team.length },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Therapy services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.line, areaServed: anchor.states },
          })),
        },
        employee: team.map((t) => ({
          "@type": "Person",
          name: t.name,
          jobTitle: t.cred ? `Therapist, ${t.cred}` : "Therapist",
        })),
      },
      {
        "@type": "Event",
        name: ocdGroup.name,
        description: ocdGroup.blurb,
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        organizer: { "@id": org },
        location: { "@type": "VirtualLocation", url: `${anchor.liveSite}/ocd-treatment-group/` },
      },
      {
        "@type": "WebPage",
        url: pageUrl,
        name: `${anchor.name} | Online Therapy in Illinois and Colorado`,
        about: { "@id": org },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
