import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarDays } from "lucide-react";

import CTA from "@/components/layout/CTA";
import FAQ from "@/components/layout/FAQ";

const aboutFAQs = [
  {
    question: "What makes Desire Aesthetics different?",
    answer:
      "We focus on personalized, natural-looking outcomes with careful consultation, premium care and treatment plans tailored to each client.",
  },
  {
    question: "Do you treat men and women?",
    answer:
      "Yes. Our treatments are designed for both men and women and are adapted to skin type, goals and comfort level.",
  },
  {
    question: "Can I book without knowing which treatment I need?",
    answer:
      "Absolutely. A consultation is the best starting point, and our team will recommend the most suitable options for your concern.",
  },
  {
    question: "Are your branches on the same standard?",
    answer:
      "Yes. Each branch is meant to deliver the same trusted experience, professional care and clinic standards.",
  },
];

export const metadata: Metadata = {
  title: "About Desire Aesthetics | Trusted Aesthetic Clinic in Pakistan",
  description:
    "Learn about Desire Aesthetics, our clinical approach, safety standards, natural results philosophy and the team behind our premium aesthetic care.",
  keywords: [
    "About Desire Aesthetics",
    "aesthetic clinic Pakistan",
    "skin clinic about us",
    "trusted aesthetic clinic",
    "natural results aesthetic treatments",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Desire Aesthetics",
    description:
      "Discover the story, values and treatment philosophy behind Desire Aesthetics.",
    url: "/about",
    siteName: "Desire Aesthetics",
    type: "website",
    images: [
      {
        url: "/doctor.webp",
        width: 1200,
        height: 630,
        alt: "Desire Aesthetics team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Desire Aesthetics",
    description:
      "Premium aesthetic care focused on natural results, safety and personalized treatment planning.",
    images: ["/doctor.webp"],
  },
};

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden bg-white">
      <section className="relative overflow-hidden pt-30 pb-16 sm:pt-28 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 bg-linear-to-b from-rose-50 via-white to-white" />
        <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-rose-200/25 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-pink-200/20 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-rose-500">
              About Us
            </p>

            <h1 className="max-w-3xl font-serif text-4xl leading-tight text-neutral-900 sm:text-5xl lg:text-6xl">
              Where clinical expertise meets
              <span className="block bg-linear-to-r from-rose-500 to-pink-500 bg-clip-text italic text-transparent">
                naturally refined results
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
              Desire Aesthetics is built around personalized care, modern
              treatment technology and a commitment to safe, natural-looking
              outcomes. Every visit starts with understanding your concern and
              ends with a plan that fits your skin, hair and lifestyle goals.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/appointment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-rose-500 to-pink-500 px-6 py-3.5 font-medium text-white shadow-xl transition hover:scale-105"
              >
                Book Consultation
                <CalendarDays size={18} />
              </Link>

              <Link
                href="/treatments"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-rose-200 bg-white px-6 py-3.5 font-medium text-neutral-800 transition hover:border-rose-400 hover:bg-rose-50 hover:text-rose-500"
              >
                Explore Treatments
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                {
                  number: "4+",
                  label: "Branches",
                },
                {
                  number: "10+",
                  label: "Treatments",
                },
                {
                  number: "5000+",
                  label: "Happy Clients",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-neutral-100 bg-white/80 p-6 text-center shadow-md backdrop-blur-md transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="text-center text-3xl font-bold text-rose-500">
                    {item.number}
                  </h3>

                  <p className="mt-1 text-center text-sm text-neutral-600">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-0 rounded-[40px] bg-rose-200/25 blur-[120px]" />

            <div className="relative overflow-hidden rounded-[40px] border border-white/60 bg-white shadow-2xl">
              <Image
                src="/doctor.webp"
                alt="Desire Aesthetics expert care"
                width={900}
                height={1100}
                priority
                className="h-full w-full object-cover"
              />

              <div className="absolute left-5 top-5 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-500">
                  Trusted Care
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  Premium experience with natural results
                </p>
              </div>

              <div className="absolute bottom-5 right-5 rounded-2xl bg-neutral-900/85 px-4 py-3 text-white shadow-xl backdrop-blur">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <BadgeCheck size={16} className="text-rose-300" />
                  Clinically guided aesthetic care
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-rose-200/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-pink-200/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[36px] border border-rose-100 bg-linear-to-br from-white via-rose-50/60 to-pink-50 p-8 shadow-xl sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
                Our Story
              </p>

              <h2 className="mt-4 font-serif text-3xl text-neutral-900 sm:text-4xl">
                Built for clients who want visible change without losing
                authenticity
              </h2>

              <p className="mt-6 text-lg leading-8 text-neutral-600">
                The clinic was created to offer aesthetic treatments that feel
                premium, professional and approachable. We do not chase
                exaggerated looks. Instead, we plan treatments carefully so the
                result looks balanced, flattering and easy to maintain.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Consultation first, treatment second",
                  "Natural results over overdone trends",
                  "Safety, hygiene and clear communication",
                  "Clinic experiences designed to feel calm and luxurious",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-rose-100">
                      <BadgeCheck size={14} className="text-rose-500" />
                    </div>
                    <p className="text-neutral-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: "Evidence-led treatment planning",
                  text: "Every recommendation is based on your concern, skin type, history and outcome goals.",
                },
                {
                  title: "Modern aesthetic technology",
                  text: "We use current treatment standards and practical protocols to keep sessions efficient and comfortable.",
                },
                {
                  title: "Natural-looking results",
                  text: "The goal is to enhance your features, not erase them or force a single aesthetic style.",
                },
                {
                  title: "Ongoing support",
                  text: "We guide you through aftercare, follow-up timing and long-term maintenance so results stay consistent.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-[30px] border border-rose-100 bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="mb-4 inline-flex rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-rose-500">
                    Core Value
                  </div>
                  <h3 className="font-serif text-2xl text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-7 text-neutral-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-linear-to-b from-white via-rose-50/30 to-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
              Our Process
            </p>
            <h2 className="mt-4 font-serif text-3xl text-neutral-900 sm:text-4xl">
              A simple experience from first visit to follow-up
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-600">
              We keep the process easy to understand so every client knows what
              happens before, during and after treatment.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Consult",
                text: "We assess your concern and define the right treatment path.",
              },
              {
                step: "02",
                title: "Plan",
                text: "You receive a personalized plan with expectations and aftercare.",
              },
              {
                step: "03",
                title: "Treat",
                text: "Your session is performed with care, comfort and attention to detail.",
              },
              {
                step: "04",
                title: "Follow Up",
                text: "We guide your next session or maintenance steps based on results.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-[30px] border border-rose-100 bg-white p-6 shadow-lg"
              >
                <p className="font-serif text-4xl text-rose-500">{item.step}</p>
                <h3 className="mt-4 font-serif text-2xl text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-neutral-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ
        faqs={aboutFAQs}
        title="Everything You"
        highlight="Need to Know"
        description="A quick overview of how our clinic works, what makes us different and how consultations are handled."
      />

      <CTA />
    </main>
  );
}
