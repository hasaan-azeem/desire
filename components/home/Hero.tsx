import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-rose-50 via-white to-white z-0">
      {/* Background Blur */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-pink-200/30 blur-[120px]" />
        <div className="absolute right-10 bottom-20 h-72 w-72 rounded-full bg-rose-300/20 blur-[120px]" />
      </div>

      <div className="mx-auto flex min-h-[calc(100svh-80px)] max-w-7xl items-center px-6 pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-24 md:pb-24 lg:pt-28 lg:pb-24 xl:pt-32 xl:pb-28">
        <div className="grid w-full items-center gap-14 md:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
          {/* ================= Left Content ================= */}
          <div className="order-2 max-w-xl space-y-8 md:order-1 lg:space-y-10">
            <div>
              <h1 className="font-serif text-[42px] leading-[1.05] font-medium text-neutral-900 sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
                Reveal Your
                <span className="mt-2 block bg-linear-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent italic">
                  Natural Glow
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-8 text-neutral-600 sm:text-lg">
                Advanced aesthetic treatments designed to bring out your natural
                beauty and boost your confidence. Safe, effective and
                personalized care across our premium locations.
              </p>
            </div>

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

          {/* ================= Right Image ================= */}
          <div className="order-1 flex justify-center md:order-2 md:justify-end">
            <div className="relative w-full max-w-80 sm:max-w-96 md:max-w-lg lg:max-w-160 xl:max-w-176">
              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-rose-200/30 blur-[90px]" />

              <Image
                src="/hero-image.webp"
                alt="Desire Aesthetics"
                width={700}
                height={850}
                priority
                className="relative z-10 -mt-15 sm:-mt-30 h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
