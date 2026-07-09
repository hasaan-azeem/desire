import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-30 pb-14 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-rose-50 via-white to-white" />

      {/* Glow */}
      <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-rose-200/25 blur-[140px]" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-pink-200/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}

          <div>
            {/* Heading */}

            <h1 className="mt-6 font-serif text-3xl leading-tight text-neutral-900 sm:text-4xl md:text-5xl xl:text-6xl">
              Discover
              <span className="block bg-linear-to-r from-rose-500 to-pink-500 bg-clip-text italic text-transparent">
                Advanced Treatments
              </span>
            </h1>

            {/* Description */}

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8 lg:mx-0">
              From glowing skin to confidence-boosting aesthetic procedures,
              explore our range of FDA-approved treatments performed by
              experienced professionals using advanced technology.
            </p>

            {/* CTA */}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-rose-500 bg-rose-500 px-4 py-2 font-medium text-white shadow-lg transition-all duration-300 ease-in-out hover:bg-white hover:text-rose-500 hover:shadow-xl sm:w-auto"
              >
                Book Consultation
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="#treatments"
                className="rounded-full border border-rose-200 bg-white px-4 py-2 font-medium text-neutral-800 transition hover:border-rose-400 hover:bg-rose-50 text-center"
              >
                Explore Treatments
              </Link>
            </div>

            {/* Stats */}

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-rose-100 bg-white p-5 text-center shadow-sm">
                <h3 className="text-3xl font-bold text-rose-500">20+</h3>

                <p className="mt-1 text-sm text-neutral-600">Treatments</p>
              </div>

              <div className="rounded-3xl border border-rose-100 bg-white text-center p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-rose-500">5000+</h3>

                <p className="mt-1 text-sm text-neutral-600">Happy Clients</p>
              </div>

              <div className="rounded-3xl border border-rose-100 bg-white text-center p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-rose-500">4+</h3>

                <p className="mt-1 text-sm text-neutral-600">Branches</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="relative order-first mx-auto w-full max-w-md lg:order-last lg:-mt-20 lg:max-w-none">
            {/* Glow */}

            <div className="absolute inset-0 rounded-full bg-rose-200/30 blur-[120px]" />

            {/* Floating Card */}

            <div className="absolute -left-6 top-12 z-20 hidden rounded-2xl border border-white/70 bg-white/90 p-5 shadow-xl backdrop-blur md:block">
              <p className="text-sm font-semibold text-neutral-900">
                ✔ FDA Approved
              </p>

              <p className="mt-1 text-sm text-neutral-500">
                Safe & Certified Procedures
              </p>
            </div>

            {/* Image */}

            <div className="relative overflow-hidden rounded-[40px] bg-white shadow-2xl">
              <Image
                src="/services/hero.webp"
                alt="Desire Aesthetics Treatments"
                width={700}
                height={850}
                priority
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating Card */}

            <div className="absolute -right-6 bottom-10 hidden rounded-2xl border border-white/70 bg-white/90 p-5 shadow-xl backdrop-blur lg:block">
              <h4 className="text-3xl font-bold text-rose-500">4.9★</h4>

              <p className="mt-1 text-sm text-neutral-500">
                Trusted by Thousands
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
