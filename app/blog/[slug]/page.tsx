import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock3, Sparkles } from "lucide-react";

import CTA from "@/components/layout/CTA";
import FAQ from "@/components/layout/FAQ";
import { blogPosts, getBlogPost } from "@/data/blog-posts";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found",
    };
  }

  return {
    title: `${post.title} | Desire Aesthetics Blog`,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      siteName: "Desire Aesthetics",
      type: "article",
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  return (
    <main className="overflow-x-hidden bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            image: post.image,
            datePublished: `${post.date} 00:00:00 +0500`,
            author: {
              "@type": "Organization",
              name: "Desire Aesthetics",
            },
            publisher: {
              "@type": "Organization",
              name: "Desire Aesthetics",
            },
          }),
        }}
      />

      <section className="relative overflow-hidden pt-30 pb-16 sm:pt-28 lg:pt-36 lg:pb-24">
        <div className="absolute inset-0 bg-linear-to-b from-rose-50 via-white to-white" />
        <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-rose-200/25 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-pink-200/20 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1fr_0.92fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500">
              <Link href="/blog" className="transition hover:text-rose-500">
                Blog
              </Link>
              <span className="h-1 w-1 rounded-full bg-neutral-300" />
              <span>{post.category}</span>
              <span className="h-1 w-1 rounded-full bg-neutral-300" />
              <span>{post.date}</span>
            </div>

            <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-tight text-neutral-900 sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
              {post.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-rose-100">
                <CalendarDays size={16} className="text-rose-500" />
                Updated for July 2026
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-rose-100">
                <Clock3 size={16} className="text-rose-500" />
                {post.readTime}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/appointment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-rose-500 to-pink-500 px-6 py-3.5 font-medium text-white shadow-xl transition hover:scale-105"
              >
                Book Consultation
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/treatments"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-rose-200 bg-white px-6 py-3.5 font-medium text-neutral-800 transition hover:border-rose-400 hover:bg-rose-50 hover:text-rose-500"
              >
                View Treatments
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-0 rounded-[40px] bg-rose-200/25 blur-[120px]" />
            <div className="relative overflow-hidden rounded-[40px] border border-white/60 bg-white shadow-2xl">
              <Image
                src={post.image}
                alt={post.imageAlt}
                width={960}
                height={860}
                priority
                className="h-full w-full object-cover"
              />

              <div className="absolute left-5 top-5 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-500">
                  {post.category}
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  SEO friendly guide
                </p>
              </div>

              <div className="absolute bottom-5 right-5 rounded-2xl bg-neutral-900/85 px-4 py-3 text-white shadow-xl backdrop-blur">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Sparkles size={16} className="text-rose-300" />
                  Natural results, clear guidance
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="space-y-8">
            {post.intro.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-8 text-neutral-700">
                {paragraph}
              </p>
            ))}

            {post.sections.map((section) => (
              <section
                key={section.heading}
                className="rounded-[32px] border border-rose-100 bg-linear-to-br from-white via-rose-50/50 to-pink-50 p-8 shadow-lg"
              >
                <h2 className="font-serif text-3xl text-neutral-900">
                  {section.heading}
                </h2>

                <div className="mt-5 space-y-4 text-neutral-700">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="leading-8">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.bullets ? (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="rounded-2xl border border-rose-100 bg-white px-4 py-3 text-sm leading-6 text-neutral-700 shadow-sm"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <section className="rounded-[32px] border border-rose-100 bg-white p-8 shadow-lg">
              <h2 className="font-serif text-3xl text-neutral-900">
                Key takeaways
              </h2>
              <div className="mt-6 grid gap-4">
                {post.takeaways.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-rose-100">
                      <Sparkles size={14} className="text-rose-500" />
                    </div>
                    <p className="leading-7 text-neutral-700">{item}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          <aside className="space-y-6">
            <div className="rounded-[32px] border border-rose-100 bg-linear-to-br from-white via-rose-50/60 to-pink-50 p-7 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
                Quick Summary
              </p>
              <h3 className="mt-4 font-serif text-2xl text-neutral-900">
                Article details
              </h3>
              <dl className="mt-6 space-y-4 text-sm text-neutral-700">
                <div className="flex items-center justify-between gap-4 border-b border-rose-100 pb-3">
                  <dt className="text-neutral-500">Category</dt>
                  <dd className="font-medium text-neutral-900">
                    {post.category}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-rose-100 pb-3">
                  <dt className="text-neutral-500">Read time</dt>
                  <dd className="font-medium text-neutral-900">
                    {post.readTime}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-rose-100 pb-3">
                  <dt className="text-neutral-500">Published</dt>
                  <dd className="font-medium text-neutral-900">{post.date}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[32px] border border-rose-100 bg-white p-7 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
                Related Search Terms
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {post.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full bg-rose-50 px-4 py-2 text-xs font-medium text-rose-500"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-rose-100 bg-white p-7 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
                Need help choosing a treatment?
              </p>
              <p className="mt-4 leading-7 text-neutral-600">
                A consultation helps you choose the right treatment based on
                your skin type, hair concerns and desired outcome.
              </p>
              <Link
                href="/appointment"
                className="mt-6 inline-flex items-center gap-2 font-medium text-rose-500 transition hover:gap-3"
              >
                Book now
                <ArrowRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-linear-to-b from-white via-rose-50/30 to-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
              More Guides
            </p>
            <h2 className="mt-4 font-serif text-3xl text-neutral-900 sm:text-4xl">
              Related articles
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group overflow-hidden rounded-[32px] border border-rose-100 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover "
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-rose-500 shadow-lg backdrop-blur">
                    {item.category}
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
                        Read time
                      </p>
                      <p className="mt-1 text-sm font-medium text-neutral-800">
                        {item.readTime}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-4 py-2 text-xs font-semibold text-white transition duration-300 group-hover:bg-rose-600">
                      Read Guide
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>

                <div className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-rose-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    Related Article
                  </div>

                  <h3 className="mt-4 font-serif text-2xl leading-tight text-neutral-900 transition-colors group-hover:text-rose-500">
                    {item.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 leading-7 text-neutral-600">
                    {item.excerpt}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 font-medium text-rose-500 transition duration-300 group-hover:gap-3">
                    Explore article
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQ
        faqs={post.faqs}
        title="Need"
        highlight="More Help"
        description="Common questions that usually come up before booking a consultation."
      />

      <CTA />
    </main>
  );
}
