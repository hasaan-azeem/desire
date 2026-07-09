import {
  CheckCircle2,
  UserRound,
  Sparkles,
  HeartHandshake,
} from "lucide-react";

interface IdealCandidateProps {
  title: string;
}

export default function IdealCandidate({ title }: IdealCandidateProps) {
  const candidates = [
    "People looking to improve their overall skin health.",
    "Anyone experiencing dull, tired or dehydrated skin.",
    "Individuals wanting natural-looking aesthetic enhancement.",
    "People preparing for weddings or special occasions.",
    "Clients seeking minimally invasive cosmetic treatments.",
    "Anyone wanting long-lasting professional skincare results.",
  ];

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-rose-50/30 via-white to-white py-16 lg:py-24">
      {/* Background */}

      <div className="absolute left-0 top-10 h-80 w-80 rounded-full bg-rose-100/40 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-pink-100/40 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:gap-16 px-6 lg:grid-cols-2">
        {/* Left */}

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-rose-500">
            Is This Right For You?
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
            Who is an
            <span className="italic text-rose-500"> Ideal Candidate?</span>
          </h2>

          <p className="mt-6 text-base leading-7 sm:text-lg sm:leading-8 text-neutral-600">
            {title} is suitable for many individuals who want healthier,
            brighter and more youthful-looking skin. During your consultation,
            our specialists evaluate your skin condition and recommend the most
            effective treatment plan for your unique concerns.
          </p>

          <div className="mt-10 space-y-5">
            {candidates.map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-rose-100 bg-white p-4 sm:p-5 shadow-sm"
              >
                <CheckCircle2
                  className="mt-1 h-6 w-6 text-rose-500"
                  strokeWidth={2}
                />

                <p className="leading-7 text-neutral-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card */}

        <div className="rounded-[32px] border border-rose-100 bg-white p-6 sm:p-8 lg:p-10 shadow-xl">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-50">
            <UserRound className="h-10 w-10 text-rose-500" />
          </div>

          <h3 className="mt-8 font-serif text-2xl sm:text-3xl text-neutral-900">
            Personalized Consultation
          </h3>

          <p className="mt-5 leading-8 text-neutral-600">
            Every client has unique skin concerns. That&apos;s why our certified
            aesthetic professionals carefully assess your skin type, medical
            history and beauty goals before recommending any treatment.
          </p>

          <div className="my-8 h-px bg-linear-to-r from-transparent via-rose-200 to-transparent" />

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Sparkles className="text-rose-500" />
              <span>Customized Treatment Plan</span>
            </div>

            <div className="flex items-center gap-3">
              <HeartHandshake className="text-rose-500" />
              <span>Professional Expert Guidance</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-rose-500" />
              <span>Safe & Comfortable Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
