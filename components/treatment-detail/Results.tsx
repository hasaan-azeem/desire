import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface ResultsProps {
  title: string;
}

export default function Results({ title }: ResultsProps) {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background */}

      <div className="absolute inset-0 bg-linear-to-b from-white via-rose-50/40 to-white" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-rose-500">
            Real Results
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">
            Before &<span className="italic text-rose-500"> After</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Every client is unique. These examples demonstrate the natural,
            noticeable improvements that can be achieved with our professional{" "}
            {title} treatments.
          </p>
        </div>

        {/* Content */}

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}

          <div className="overflow-hidden rounded-[32px] shadow-2xl">
            <div className="relative aspect-4/3">
              <Image
                src="/before-after/hydra-before-after.webp"
                alt={`${title} Before and After`}
                fill
                sizes="(max-width:768px)100vw,50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right */}

          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-500">
              <Sparkles size={18} />
              Visible Transformation
            </div>

            <h3 className="mt-8 font-serif text-4xl text-neutral-900">
              Beautiful Results,
              <span className="italic text-rose-500"> Naturally</span>
            </h3>

            <p className="mt-6 leading-8 text-neutral-600">
              Our treatments are designed to enhance your natural beauty—not
              change it. Every procedure focuses on balanced, elegant and
              long-lasting results while maintaining the health of your skin.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Improved skin texture",
                "Healthy glowing complexion",
                "Visible reduction in imperfections",
                "Natural-looking enhancement",
                "Minimal downtime",
              ].map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="text-neutral-700">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/booking"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-rose-500 px-8 py-4 font-semibold text-white transition hover:bg-rose-600"
            >
              Book Consultation
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
