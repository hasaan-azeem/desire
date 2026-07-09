import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

interface BenefitsProps {
  title: string;
}

const benefits = [
  {
    icon: Sparkles,
    title: "Visible Results",
    description:
      "Notice healthier, brighter and more youthful-looking skin after your treatment.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Procedure",
    description:
      "Performed using FDA-approved equipment by trained aesthetic professionals.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    description:
      "Every treatment plan is customized according to your skin type and concerns.",
  },
  {
    icon: CheckCircle2,
    title: "Minimal Downtime",
    description:
      "Most treatments allow you to return to your normal routine the same day.",
  },
];

export default function Benefits({ title }: BenefitsProps) {
  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <div className="absolute inset-0 bg-linear-to-b from-rose-50/40 via-white to-white" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
            Benefits
          </p>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl">
            Why Choose
            <span className="italic text-rose-500"> {title}?</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-8 text-neutral-600">
            Our treatments combine advanced technology, experienced specialists
            and personalized care to deliver beautiful, natural-looking results.
          </p>
        </div>

        {/* Cards */}

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-[30px] border border-rose-100 bg-white p-6 sm:p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-rose-200 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-rose-50 transition group-hover:bg-rose-500">
                  <Icon className="h-8 w-8 text-rose-500 group-hover:text-white" />
                </div>

                <h3 className="mt-6 font-serif text-xl sm:text-2xl text-neutral-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-neutral-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
