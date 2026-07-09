import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import CTA from "@/components/layout/CTA";
import { blogPosts } from "@/data/blog-posts";

const topicHighlights = [
  "Treatment education and expectations",
  "Skincare maintenance and aftercare",
  "Hair, laser and injectables guidance",
  "Clinic updates and consultation tips",
];

export const metadata: Metadata = {
  title:
    "Aesthetic Blog | Skincare, Hair & Treatment Guides | Desire Aesthetics",
  description:
    "Read practical skincare, laser, Botox and treatment guides from Desire Aesthetics. Learn what to expect, how to prepare and how to maintain results.",
  keywords: [
    "aesthetic blog Pakistan",
    "skincare blog",
    "laser hair removal guide",
    "Botox aftercare",
    "HydraFacial benefits",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Aesthetic Blog | Desire Aesthetics",
    description:
      "Expert treatment guides, skincare tips and aftercare advice from Desire Aesthetics.",
    url: "/blog",
    siteName: "Desire Aesthetics",
    type: "website",
    images: [
      {
        url: "/services/hero.webp",
        width: 1200,
        height: 630,
        alt: "Desire Aesthetics blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aesthetic Blog | Desire Aesthetics",
    description:
      "Practical treatment guides and skincare insights designed to support SEO and help clients make informed decisions.",
    images: ["/services/hero.webp"],
  },
};

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const blogList = blogPosts.slice(1);

  return (
    <main className="overflow-x-hidden bg-white">
      <section className="relative overflow-hidden pt-30 pb-16 sm:pt-28 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 bg-linear-to-b from-rose-50 via-white to-white" />
        <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-rose-200/25 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-pink-200/20 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 inline-flex rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-rose-500">
              Blog & Guides
            </p>

            <h1 className="font-serif text-4xl leading-tight text-neutral-900 sm:text-5xl lg:text-6xl">
              Practical aesthetic guides for
              <span className="block bg-linear-to-r from-rose-500 to-pink-500 bg-clip-text italic text-transparent">
                better informed decisions
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-neutral-600">
              Explore SEO-friendly treatment guides, aftercare advice and skin
              maintenance tips written to answer real client questions. Every
              article is designed to help visitors understand their options
              before booking a consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 pt-4 sm:grid-cols-3 ">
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
                className="rounded-3xl border border-neutral-100 bg-white/80 p-6 shadow-md backdrop-blur-md transition hover:-translate-y-1 hover:shadow-lg text-center"
              >
                <h3 className="text-3xl font-bold text-rose-500 text-center ">
                  {item.number}
                </h3>

                <p className="mt-1 text-sm text-neutral-600 text-center">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
              Featured Guide
            </p>
            <h2 className="mt-4 font-serif text-3xl text-neutral-900 sm:text-4xl">
              Start with the most useful guide, then browse the rest
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-600">
              One strong feature article gives visitors a clear place to begin,
              while the smaller cards keep the rest of the content easy to scan.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[36px] border border-rose-100 bg-linear-to-br from-white via-rose-50/60 to-pink-50 p-8 shadow-xl sm:p-10 lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
                What We Cover
              </p>

              <h2 className="mt-4 font-serif text-3xl text-neutral-900 sm:text-4xl">
                Content built to support trust, search intent and booking
                decisions
              </h2>

              <p className="mt-6 text-lg leading-8 text-neutral-600">
                The blog is not just for updates. It acts as a knowledge hub for
                people comparing treatment options, checking aftercare advice or
                learning how to prepare for their first visit.
              </p>

              <div className="mt-8 space-y-4">
                {topicHighlights.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-rose-100">
                      <Sparkles size={14} className="text-rose-500" />
                    </div>
                    <p className="text-neutral-700">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/treatments"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-6 py-3.5 font-medium text-white transition hover:bg-rose-500"
                >
                  Browse Treatments
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/appointment"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-rose-200 bg-white px-6 py-3.5 font-medium text-neutral-800 transition hover:border-rose-400 hover:bg-rose-50 hover:text-rose-500"
                >
                  Book Consultation
                </Link>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[featuredPost, ...blogList].map((post, index) => (
                <article
                  key={post.slug}
                  className={`group flex h-full flex-col overflow-hidden rounded-[32px] border border-rose-100 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="relative aspect-4/3 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 1200px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent" />
                    <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-rose-500 backdrop-blur">
                      {post.category}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500">
                      <span>{post.date}</span>
                      <span className="h-1 w-1 rounded-full bg-neutral-300" />
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="mt-4 font-serif text-2xl text-neutral-900 transition-colors group-hover:text-rose-500 sm:text-3xl">
                      {post.title}
                    </h2>

                    <p className="mt-4 leading-7 text-neutral-600">
                      {post.excerpt}
                    </p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-auto inline-flex items-center gap-2 pt-6 font-medium text-rose-500 transition hover:gap-3"
                    >
                      Read Full Guide
                      <ArrowRight size={16} />
                    </Link>
                  </div>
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
              Why This Blog Helps SEO
            </p>
            <h2 className="mt-4 font-serif text-3xl text-neutral-900 sm:text-4xl">
              Each article targets a specific search intent
            </h2>
            <p className="mt-5 text-lg leading-8 text-neutral-600">
              Instead of generic filler, these articles answer the exact
              questions people ask before booking treatments.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Treatment education",
                text: "Explain the process, expectations and outcomes so visitors trust your expertise.",
              },
              {
                title: "Aftercare guidance",
                text: "Answer post-treatment questions that bring in long-tail search traffic and reduce friction.",
              },
              {
                title: "Internal linking",
                text: "Send readers from articles to treatments, branches and appointment pages to support conversions.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[30px] border border-rose-100 bg-white p-7 shadow-lg"
              >
                <h3 className="font-serif text-2xl text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-neutral-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
