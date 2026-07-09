import Image from "next/image";
import Link from "next/link";
import { Check, CalendarDays } from "lucide-react";

const features = [
  "Aesthetic Physician & Specialist",
  "Certified in Advanced Aesthetic Treatments",
  "Expert in Non-Surgical Procedures",
  "Thousands of Successful Treatments",
  "Passionate About Natural Results",
];

export default function Expert() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Blur */}
      <div className="absolute left-0 top-10 h-80 w-80 rounded-full bg-rose-200/20 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-pink-200/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-[380px_1fr_340px]">
          {/* IMAGE */}

          <div className="relative h-125 overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="/doctor.webp"
              alt="Dr Zumar"
              fill
              sizes="(max-width:768px)100vw,50vw"
              priority
              className="object-cover"
            />
          </div>

          {/* CONTENT */}

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
              Our Expert
            </p>

            <h2 className="font-serif text-5xl leading-tight text-neutral-900">
              Meet
              <br />
              <span className="font-semibold">Dr. Zumar</span>
            </h2>

            <h3 className="mt-2 text-4xl italic font-light text-rose-400">
              Zumar Aesthetics
            </h3>

            <p className="mt-8 max-w-xl text-[17px] leading-8 text-neutral-600">
              Dr. Zumar is a certified aesthetic physician with years of
              experience in advanced non-surgical treatments. Her artistic
              approach, precision and personalized care have helped thousands of
              clients achieve naturally beautiful results.
            </p>

            <Link
              href="/appointment"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-linear-to-r from-rose-500 to-pink-500 px-8 py-4 font-medium text-white shadow-xl transition hover:scale-105"
            >
              Book Consultation
              <CalendarDays size={18} />
            </Link>
          </div>

          {/* FEATURES */}

          <div className="rounded-[32px] border border-rose-100 bg-linear-to-br from-white via-rose-50/70 to-pink-50 p-8 shadow-xl">
            <div className="space-y-6">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-4">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-rose-100">
                    <Check size={14} className="text-rose-500" />
                  </div>

                  <p className="text-[15px] leading-7 text-neutral-700">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
