import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { treatments } from "@/data/treatments";

import Hero from "@/components/treatment-detail/Hero";
import Overview from "@/components/treatment-detail/Overview";
import Benefits from "@/components/treatment-detail/Benefits";
import Process from "@/components/treatment-detail/Process";
import IdealCandidate from "@/components/treatment-detail/IdealCandidate";
import FAQ from "@/components/layout/FAQ";
import { homeFAQs } from "@/data/faqs";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const treatment = treatments.find((item) => item.slug === slug);

  if (!treatment) {
    return {
      title: "Treatment Not Found",
    };
  }

  return {
    title: `${treatment.title} | Desire Aesthetics`,
    description: treatment.description,
  };
}

export default async function TreatmentDetailPage({ params }: Props) {
  const { slug } = await params;

  const treatment = treatments.find((item) => item.slug === slug);

  if (!treatment) {
    notFound();
  }

  return (
    <main>
      {/* Hero Section */}
      {/* <Breadcrumb title={treatment.title} /> */}
      <Hero treatment={treatment} />

      {/* Overview */}
      <Overview treatment={treatment} />

      {/* Benefits */}
      <Benefits title={treatment.title} />

      {/* Procedure */}
      <Process title={treatment.title} />

      <IdealCandidate title={treatment.title} />
      {/* FAQ */}
      <FAQ
        faqs={homeFAQs}
        title="Everything You"
        highlight="Need to Know"
        description="Find answers to the most common questions about our treatments, consultations and appointments."
      />

      {/* <BookingCTA /> */}
    </main>
  );
}
