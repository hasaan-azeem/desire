import { Search, Sparkles, HeartHandshake, BadgeCheck } from "lucide-react";

interface ProcessProps {
  title: string;
}

export default function Process({ title }: ProcessProps) {
  const steps = [
    {
      icon: Search,
      title: "Consultation",
      description: `Our skincare expert carefully analyzes your skin and understands your goals before starting your ${title}.`,
    },
    {
      icon: Sparkles,
      title: "Treatment",
      description: `Your ${title} is performed using advanced equipment and premium products in a comfortable clinical environment.`,
    },
    {
      icon: HeartHandshake,
      title: "Aftercare",
      description:
        "You'll receive personalized aftercare instructions to maximize results and maintain healthy skin.",
    },
    {
      icon: BadgeCheck,
      title: "Follow-Up",
      description:
        "If required, our specialists schedule follow-up sessions to ensure optimal long-term results.",
    },
  ];

  return (
    <section className="relative overflow-hidden py-14 lg:py-18">
      {/* Background */}

      <div className="absolute inset-0 bg-linear-to-b from-white via-rose-50/30 to-white" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
            Treatment Process
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">
            How Your
            <span className="italic text-rose-500"> {title}</span> Works
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Every treatment follows a carefully designed process to deliver
            safe, comfortable and natural-looking results.
          </p>
        </div>

        {/* Timeline */}

        <div className="relative grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="group relative rounded-[30px] border border-rose-100 bg-white p-6 sm:p-8 text-center shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Step Number */}

                <span className="absolute right-5 top-5 text-4xl sm:text-5xl font-serif text-rose-100">
                  0{index + 1}
                </span>

                {/* Icon */}

                <div className="mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-rose-50 transition group-hover:bg-rose-500">
                  <Icon className="h-9 w-9 text-rose-500 transition group-hover:text-white" />
                </div>

                <h3 className="mt-8 font-serif text-2xl text-neutral-900">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-neutral-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
