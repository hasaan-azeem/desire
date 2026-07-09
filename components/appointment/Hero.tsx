import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-white pt-32 pb-20 lg:pt-40 lg:pb-24">
      {/* Background Glow */}
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-rose-200/20 blur-[140px]" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-pink-200/20 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
            <Calendar className="h-4 w-4" />
            Appointment
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Book Your
            <span className="block italic text-rose-500">
              Free Consultation
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
            Schedule a personalized consultation with our certified aesthetic
            specialists. Whether you&apos;re interested in Hydra Facial, Laser Hair
            Removal, Botox, PRP, or Skin Treatments, we&apos;re here to guide you.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#booking-form"
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-rose-500 to-pink-500 px-7 py-4 font-semibold text-white shadow-lg transition hover:scale-105"
            >
              Book Now
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/treatments"
              className="rounded-full border border-rose-200 bg-white px-7 py-4 font-semibold text-neutral-800 transition hover:border-rose-400 hover:text-rose-500"
            >
              Explore Treatments
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-neutral-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-rose-500" />
              FDA Approved Treatments
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-rose-500" />
              Certified Specialists
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-rose-500" />
              Personalized Care
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="relative">
          <div className="absolute inset-0 rounded-[40px] bg-rose-200/30 blur-3xl" />

          <div className="relative overflow-hidden rounded-[40px] border border-white/60 bg-white shadow-2xl">
            <Image
              src="/appointment/hero.webp"
              alt="Book an appointment at Desire Aesthetics"
              width={700}
              height={850}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-1/2 w-[90%] -translate-x-1/2 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl backdrop-blur-xl">
            <p className="text-sm text-neutral-500">
              Trusted by Thousands
            </p>

            <h3 className="mt-1 font-serif text-xl text-neutral-900">
              Safe • Professional • Personalized
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}