import type { Metadata } from "next";

import Branches from "@/components/branch/Branches";
import ContactHero from "@/components/contact/ContactHero";
import Booking from "@/components/home/Booking";
import FAQ from "@/components/layout/FAQ";
import { homeFAQs } from "@/data/faqs";
import Testimonials from "@/components/home/Testimonials";

export const metadata: Metadata = {
  title: "Contact Desire Aesthetics | Book Your Consultation",
  description:
    "Contact Desire Aesthetics for Laser Hair Removal, Hydra Facial, Botox, Skin Treatments and aesthetic consultations across Pakistan.",
  keywords: [
    "Desire Aesthetics Contact",
    "Aesthetic Clinic Pakistan",
    "Laser Hair Removal Appointment",
    "Skin Clinic Contact",
  ],
};

export default function ContactPage() {
  return (
    <main className="relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-rose-50/40 via-white to-white" />

      <ContactHero />

      {/* Reuse Booking Form */}
      <div className="mb-18">
        <Booking />
      </div>

      <Testimonials />
      <Branches />
      <FAQ
        faqs={homeFAQs}
        title="Everything You"
        highlight="Need to Know"
        description="Find answers to the most common questions about our treatments, consultations and appointments."
      />
    </main>
  );
}
