import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { treatments } from "@/data/treatments";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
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

export default async function TreatmentDetailPage({
  params,
}: Props) {
  const { slug } = await params;

  const treatment = treatments.find((item) => item.slug === slug);

  if (!treatment) {
    notFound();
  }

  return (
    <main className="py-32">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="font-serif text-5xl">{treatment.title}</h1>

        <p className="mt-6 max-w-3xl text-lg text-neutral-600">
          {treatment.description}
        </p>
      </div>
    </main>
  );
}