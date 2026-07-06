import {
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Advanced Technology",
    description:
      "We use the latest FDA-approved machines and modern techniques to deliver safe, effective and long-lasting aesthetic treatments.",
  },
  {
    icon: BadgeCheck,
    title: "Expert Professionals",
    description:
      "Our certified doctors and experienced therapists provide personalized treatment plans tailored to every client.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Hygienic",
    description:
      "We maintain the highest standards of hygiene, sterilization and patient safety in every procedure.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    description:
      "Every treatment is customized according to your skin type, beauty goals and lifestyle for natural results.",
  },
];

export default function Choose() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/40 via-white to-white py-24">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-rose-200/20 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-pink-200/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mx-auto mb-20 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
            Why Choose Desire Aesthetics
          </p>

          <h2 className="font-serif text-4xl font-medium text-neutral-900 md:text-5xl">
            Confidence is Your
            <span className="block italic text-rose-500">Best Accessory</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Experience world-class aesthetic treatments delivered by certified
            experts using advanced technology in a luxurious environment.
          </p>

          {/* Decorative Divider */}

          <div className="mt-10 flex items-center justify-center gap-5">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-rose-300" />

            <div className="flex gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              <span className="h-2 w-2 rounded-full bg-rose-300" />
              <span className="h-2 w-2 rounded-full bg-rose-200" />
            </div>

            <div className="h-px w-24 bg-gradient-to-l from-transparent to-rose-300" />
          </div>
        </div>

        {/* Features */}

        <div className="grid grid-cols-1 gap-y-14 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative flex flex-col items-center px-8 text-center"
              >
                {/* Vertical Divider */}

                {index !== features.length - 1 && (
                  <div className="absolute right-0 top-0 hidden h-full xl:block">
                    <div className="mx-auto h-full w-px bg-gradient-to-b from-transparent via-rose-200 to-transparent" />
                  </div>
                )}

                {/* Icon */}

                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-rose-100 bg-white shadow-lg transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
                  <Icon className="h-10 w-10 text-rose-500" strokeWidth={1.8} />
                </div>

                {/* Title */}

                <h3 className="mt-8 font-serif text-2xl font-medium text-neutral-900">
                  {feature.title}
                </h3>

                {/* Mini Divider */}

                <div className="my-5 flex items-center gap-2">
                  <span className="h-px w-8 bg-rose-200" />
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span className="h-px w-8 bg-rose-200" />
                </div>

                {/* Description */}

                <p className="leading-8 text-neutral-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
