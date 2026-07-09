"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <>
      {/* ================= CTA ================= */}

      <div className="relative mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20 mb-20 rounded-[32px] border border-white/40 bg-white/60 p-10 shadow-xl backdrop-blur-xl">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.3em] text-rose-500">
              Ready To Transform?
            </p>

            <h2 className="font-serif text-3xl text-neutral-900 md:text-4xl">
              Book Your Consultation Today
            </h2>

            <p className="mt-4 max-w-2xl text-neutral-600">
              Experience personalized aesthetic treatments from certified
              professionals across our premium clinics.
            </p>
          </div>

          <Link
            href="/appointment"
            className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-7 py-4 text-white transition hover:bg-rose-600"
          >
            Book Appointment
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </>
  );
};

export default CTA;
