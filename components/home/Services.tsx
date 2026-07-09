import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Highlighter } from "@/components/ui/highlighter";

const services = [
  {
    title: "Laser Hair Removal",
    slug: "laser-hair-removal",
    image: "/services/laser.webp",
    description:
      "Safe, painless and permanent laser hair reduction for smooth skin.",
    duration: "30-60 min",
  },
  {
    title: "Hydra Facial",
    slug: "hydra-facial",
    image: "/services/hydra.webp",
    description:
      "Deep cleansing, hydration and glowing skin in a single treatment.",
    duration: "45 min",
  },
  {
    title: "Botox",
    slug: "botox",
    image: "/services/botox.webp",
    description:
      "Reduce fine lines and wrinkles while maintaining natural expressions.",
    duration: "20 min",
  },
  {
    title: "Lip Fillers",
    slug: "lip-fillers",
    image: "/services/fillers.webp",
    description:
      "Naturally enhanced lips with premium dermal filler treatments.",
    duration: "30 min",
  },
  {
    title: "Hair Treatment",
    slug: "hair-treatment",
    image: "/services/hair.webp",
    description:
      "Hair restoration and scalp treatments for stronger healthier hair.",
    duration: "60 min",
  },
  {
    title: "Skin Whitening",
    slug: "skin-whitening",
    image: "/services/whitening.webp",
    description:
      "Professional skin brightening treatments for an even radiant complexion.",
    duration: "45 min",
  },
];

export default function Services() {
  return (
    <section className="relative py-18 bg-linear-to-b from-white to-rose-50">
      {/* Background Blur */}
      <div className="absolute left-0 top-40 h-80 w-80 rounded-full bg-pink-200/20 blur-[120px]" />
      <div className="absolute right-0 bottom-20 h-80 w-80 rounded-full bg-rose-200/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-rose-500">
            OUR SPECIALITIES
          </p>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl text-neutral-900">
            {" "}
            <Highlighter
              action="underline"
              color="#EC003F"
              strokeWidth={3}
              isView={true}
            >
              {" "}
              Our Premium Treatments{" "}
            </Highlighter>{" "}
          </h2>

          <p className="mt-5 text-lg leading-8 text-neutral-600">
            Discover advanced aesthetic procedures performed by experienced
            professionals using modern technology to help you achieve naturally
            beautiful results.
          </p>
        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/${service.slug}`}
              className="group overflow-hidden rounded-[30px] border border-rose-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}

              <div className="relative h-82 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="
    (max-width: 768px) 100vw,
    (max-width: 1280px) 50vw,
    33vw
  "
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />

                {/* <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-sm font-medium backdrop-blur">
                  {service.duration}
                </div> */}
              </div>

              {/* Content */}

              <div className="p-7">
                <h3 className="text-2xl font-semibold text-neutral-900">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-neutral-600">
                  {service.description}
                </p>

                {/* Features */}

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-rose-50 px-3 py-1 text-sm text-rose-500">
                    FDA Approved
                  </span>

                  <span className="rounded-full bg-rose-50 px-3 py-1 text-sm text-rose-500">
                    Safe
                  </span>

                  <span className="rounded-full bg-rose-50 px-3 py-1 text-sm text-rose-500">
                    Certified Experts
                  </span>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <span className="text-sm font-medium text-rose-500">
                    Learn More
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-500 text-white transition group-hover:translate-x-1">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}

        <div className="mt-15 text-center">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-3 rounded-full bg-neutral-900 px-8 py-4 text-white transition hover:bg-black"
          >
            View All Treatments
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
