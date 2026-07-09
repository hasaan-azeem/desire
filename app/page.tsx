import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import Choose from "@/components/home/Choose";
import Services from "@/components/home/Services";
import BeforeAfter from "@/components/home/BeforeAfter";
import Testimonials from "@/components/home/Testimonials";
import Expert from "@/components/home/Expert";
import InstagramGallery from "@/components/home/InstagramGallery";
import Booking from "@/components/home/Booking";
import Branches from "@/components/branch/Branches";
import FAQ from "@/components/layout/FAQ";
import { homeFAQs } from "@/data/faqs";
import CTA from "@/components/layout/CTA";

// import Branches from "@/components/home/Branches";

export const metadata: Metadata = {
  title:
    "Desire Aesthetics | Laser Hair Removal, Hydra Facial & Skin Clinic Pakistan",
  description:
    "Desire Aesthetics provides premium Laser Hair Removal, Hydra Facial, Botox, Lip Fillers, Hair Treatments and Skin Whitening with clinics in Lahore, Gujranwala, Gujrat and Sialkot.",

  keywords: [
    "Laser Hair Removal Pakistan",
    "Hydra Facial Pakistan",
    "Botox Lahore",
    "Lip Fillers Pakistan",
    "Hair Treatment",
    "Skin Whitening",
    "Aesthetic Clinic",
    "Desire Aesthetics",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Desire Aesthetics",
    description:
      "Premium aesthetic treatments across Pakistan including Laser Hair Removal, Hydra Facial, Botox, Skin Whitening and Hair Treatments.",
    url: "/",
    siteName: "Desire Aesthetics",
    locale: "en_PK",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Desire Aesthetics",
    description:
      "Premium aesthetic clinic providing advanced skin and hair treatments.",
  },
};

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Hero />

      <Choose />

      <Services />

      <BeforeAfter />

      <Testimonials />
      <Expert />
      <InstagramGallery />
      <Booking />
      <Branches />
      <FAQ
        faqs={homeFAQs}
        title="Everything You"
        highlight="Need to Know"
        description="Find answers to the most common questions about our treatments, consultations and appointments."
      />
      <CTA />
    </main>
  );
}
