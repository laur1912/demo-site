import type { Metadata } from "next";
import { AvenaHome } from "../AvenaHome";

export const metadata: Metadata = {
  title: { absolute: "Avena Psychological Services | Virtual Therapy in New York & New Jersey (Version 1)" },
  description:
    "Virtual therapy across New York and New Jersey with Avena's psychologists and therapists. In-network with Aetna, BCBS and UnitedHealthcare. New clients usually start within a week.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <AvenaHome version={1} />;
}
