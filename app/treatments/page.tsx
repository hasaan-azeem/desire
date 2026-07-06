import type { Metadata } from "next";

import TreatmentsPage from "./TreatmentsPage";

export const metadata: Metadata = {
  title: "Skin, Hair & Aesthetic Treatments | Desire Aesthetics Pakistan",

  description:
    "Explore HydraFacial, Laser Hair Removal, Botox, Lip Fillers, PRP Hair Treatment, Skin Whitening and more at Desire Aesthetics. Personalized aesthetic treatments by certified professionals.",

  keywords: [
    "Hydra Facial Pakistan",
    "Laser Hair Removal",
    "Botox",
    "Lip Fillers",
    "PRP Hair Treatment",
    "Skin Whitening",
    "Aesthetic Clinic Pakistan",
    "Desire Aesthetics",
    "Skin Clinic Lahore",
    "Skin Clinic Gujranwala",
    "Skin Clinic Sialkot",
    "Beauty Treatments",
  ],

  openGraph: {
    title: "Premium Skin & Aesthetic Treatments | Desire Aesthetics",

    description:
      "Discover advanced facial, hair, laser and anti-aging treatments with personalized care from Desire Aesthetics.",

    images: [
      {
        url: "/images/treatments/hero.webp",
        width: 1200,
        height: 630,
        alt: "Desire Aesthetics Treatments",
      },
    ],

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Premium Aesthetic Treatments",

    description:
      "Hydra Facial • Botox • Laser Hair Removal • PRP • Skin Whitening",

    images: ["/images/treatments/hero.webp"],
  },

  alternates: {
    canonical: "/treatments",
  },
};

export default function Page() {
  return <TreatmentsPage />;
}
