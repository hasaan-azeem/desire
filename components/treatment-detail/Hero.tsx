import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  BadgeDollarSign,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Treatment } from "@/data/treatments";

interface HeroProps {
  treatment: Treatment;
}

export default function Hero({ treatment }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-rose-50 via-white to-white pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-30 lg:pb-18">
      {/* Background Blur */}

      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-rose-200/20 blur-[140px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-pink-200/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* <Breadcrumb title={treatment.title} /> */}

        <div className="mt-10 grid items-center gap-10 lg:gap-14 lg:grid-cols-2">
          {/* Left */}

          <div className="text-center lg:text-left">
            <span className="inline-flex rounded-full bg-rose-100 px-4 py-2 text-[11px] sm:px-5 text-xs font-semibold uppercase tracking-[0.25em] text-rose-600">
              {treatment.category}
            </span>

            <h1 className="mt-6 font-serif text-3xl sm:text-4xl md:text-5xl xl:text-6xl leading-tight text-neutral-900">
              {treatment.title}
            </h1>

            <p className="mt-6 max-w-xl mx-auto text-base leading-7 sm:text-lg sm:leading-8 lg:mx-0 text-neutral-600">
              {treatment.description}
            </p>

            {/* Meta */}

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-rose-100 bg-white px-5 py-4 p-4 shadow-sm">
                <Clock3 className="text-rose-500" size={20} />
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-500">
                    Duration
                  </p>
                  <p className="font-semibold">{treatment.duration}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-rose-100 bg-white px-5 py-4 shadow-sm">
                <BadgeDollarSign className="text-rose-500" size={20} />
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-500">
                    Pricing
                  </p>
                  <p className="font-semibold">{treatment.price}</p>
                </div>
              </div>
            </div>

            {/* Highlights */}

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-rose-500" size={20} />
                <span className="text-neutral-700">
                  FDA-approved technology & certified professionals
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="text-rose-500" size={20} />
                <span className="text-neutral-700">
                  Personalized treatment plans for natural-looking results
                </span>
              </div>
            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-rose-500 to-pink-500 px-8 py-4 font-semibold text-center text-white shadow-lg transition hover:scale-105"
              >
                Book Consultation
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-rose-200 bg-white px-8 py-4 font-semibold text-neutral-800 transition hover:border-rose-500 hover:text-rose-500"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right */}

          <div className="relative order-first mx-auto w-full max-w-md lg:order-last lg:max-w-none">
            <div className="absolute -left-6 -top-6 h-full w-full rounded-[36px] bg-rose-100/40 blur-2xl" />

            <div className="relative overflow-hidden rounded-[36px] border border-white/60 bg-white shadow-2xl">
              <div className="relative aspect-4/5">
                <Image
                  src={treatment.image}
                  alt={treatment.title}
                  fill
                  priority
                  sizes="(max-width:768px)100vw,50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating Card */}

            <div className="absolute left-1/2 -bottom-4 w-[92%] -translate-x-1/2 rounded-2xl p-4 sm:-bottom-6 sm:p-5 border border-white/70 bg-white/90 shadow-xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-500">
                    Trusted by Thousands
                  </p>

                  <h4 className="font-serif text-md sm:text-lg text-neutral-900">
                    Safe • Effective • Personalized
                  </h4>
                </div>

                <div className="rounded-full bg-rose-100 p-4">
                  <ShieldCheck className="text-rose-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
