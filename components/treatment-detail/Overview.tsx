import { Clock3, ShieldCheck, Sparkles, HeartHandshake } from "lucide-react";

interface OverviewProps {
  treatment: {
    title: string;
    description: string;
    duration: string;
    category: string;
  };
}

export default function Overview({ treatment }: OverviewProps) {
  const highlights = [
    {
      icon: Clock3,
      title: "Treatment Time",
      value: treatment.duration,
    },
    {
      icon: Sparkles,
      title: "Best For",
      value: treatment.category,
    },
    {
      icon: ShieldCheck,
      title: "Downtime",
      value: "Minimal to None",
    },
    {
      icon: HeartHandshake,
      title: "Results",
      value: "Natural & Long Lasting",
    },
  ];

  return (
    <section className="relative overflow-hidden py-14 lg:py-20">
      {/* Background */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-rose-100/40 blur-[120px]" />
      <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-pink-100/40 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          {/* Left */}
          <div className="text-left">
            <p className="mb-3 text-xs text-center sm:text-left font-semibold uppercase tracking-[0.3em] text-rose-500 sm:text-sm">
              Treatment Overview
            </p>

            <h2 className="font-serif text-3xl leading-tight text-neutral-900 sm:text-4xl lg:text-5xl">
              What is
              <span className="italic text-rose-500 ">
                {" "}
                {treatment.title}
              </span>
              ?
            </h2>

            <div className="mt-6 space-y-5 text-base leading-7 text-neutral-600 sm:mt-8 sm:space-y-6 sm:text-lg sm:leading-8">
              <p>
                {treatment.title} is one of our most popular aesthetic
                treatments, designed to improve your natural beauty while
                maintaining healthy, youthful-looking skin. Every procedure is
                performed by trained professionals using modern techniques and
                internationally approved equipment to ensure both safety and
                exceptional results.
              </p>

              <p>
                {treatment.description} Our specialists carefully assess your
                skin concerns and create a personalized treatment plan tailored
                specifically to your needs, helping you achieve natural,
                long-lasting improvements without unnecessary downtime.
              </p>

              <p>
                At Desire Aesthetics, we prioritize comfort, hygiene, and
                patient satisfaction. Whether you&apos;re visiting us for preventive
                skincare, rejuvenation, or advanced aesthetic enhancement, our
                goal is to deliver visible results that boost your confidence
                and overall well-being.
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="rounded-[28px] border border-rose-100 bg-white p-5 shadow-xl sm:p-8">
            <h3 className="mb-6 font-serif text-xl text-neutral-900 sm:mb-8 sm:text-2xl">
              Quick Highlights
            </h3>

            <div className="space-y-4 sm:space-y-5">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-2xl bg-rose-50/60 p-4 transition-all duration-300 hover:bg-rose-50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm sm:h-12 sm:w-12">
                      <Icon
                        className="h-5 w-5 text-rose-500 sm:h-6 sm:w-6"
                        strokeWidth={1.8}
                      />
                    </div>

                    <div>
                      <p className="text-xs text-neutral-500 sm:text-sm">
                        {item.title}
                      </p>

                      <h4 className="text-sm font-semibold text-neutral-900 sm:text-base">
                        {item.value}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Divider */}
            <div className="my-6 h-px bg-linear-to-r from-transparent via-rose-200 to-transparent sm:my-8" />

            <p className="text-sm leading-6 text-neutral-500 sm:leading-7">
              Every treatment begins with a personalized consultation to ensure
              the safest approach and the most effective results based on your
              skin type and aesthetic goals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}