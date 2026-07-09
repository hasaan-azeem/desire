import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Desire Aesthetics",
  description:
    "Read the Privacy Policy of Desire Aesthetics to learn how we collect, use, and protect your personal information.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-linear-to-b from-rose-50 via-white to-white">
      {/* Hero */}
      <section className="pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <span className="inline-flex rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
            Legal
          </span>

          <h1 className="mt-6 font-serif text-4xl text-neutral-900 sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
            Your privacy is important to us. This Privacy Policy explains how
            Desire Aesthetics collects, uses, stores, and protects your personal
            information when you visit our website or book our services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-rose-100 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
          <div className="space-y-10">
            <section>
              <h2 className="font-serif text-2xl text-neutral-900">
                Information We Collect
              </h2>

              <p className="mt-4 leading-8 text-neutral-600">
                We may collect personal information that you voluntarily provide
                through our booking forms, consultation requests, contact forms,
                or when communicating with our team.
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-600">
                <li>Full name</li>
                <li>Phone number</li>
                <li>Email address</li>
                <li>Treatment preferences</li>
                <li>Appointment details</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-neutral-900">
                How We Use Your Information
              </h2>

              <p className="mt-4 leading-8 text-neutral-600">
                Your information is used solely to provide our services,
                communicate with you, schedule appointments, respond to
                inquiries, improve customer experience, and comply with legal
                obligations.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-neutral-900">Cookies</h2>

              <p className="mt-4 leading-8 text-neutral-600">
                Our website may use cookies and similar technologies to improve
                website performance, analyze visitor traffic, and enhance your
                browsing experience. You can disable cookies through your
                browser settings if you prefer.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-neutral-900">
                Data Security
              </h2>

              <p className="mt-4 leading-8 text-neutral-600">
                We implement reasonable administrative and technical safeguards
                to protect your personal information from unauthorized access,
                disclosure, alteration, or misuse.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-neutral-900">
                Third-Party Services
              </h2>

              <p className="mt-4 leading-8 text-neutral-600">
                We may use trusted third-party services for website analytics,
                appointment management, or communication. These providers only
                receive the information necessary to perform their services and
                are expected to protect your data.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-neutral-900">
                Your Rights
              </h2>

              <p className="mt-4 leading-8 text-neutral-600">
                You may request access to your personal information, ask for
                corrections, request deletion where applicable, or withdraw your
                consent for future communications by contacting us.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-neutral-900">
                Changes to This Policy
              </h2>

              <p className="mt-4 leading-8 text-neutral-600">
                We may update this Privacy Policy from time to time. Any changes
                will be published on this page along with the revised effective
                date.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-neutral-900">
                Contact Us
              </h2>

              <p className="mt-4 leading-8 text-neutral-600">
                If you have any questions regarding this Privacy Policy or how
                your information is handled, please contact Desire Aesthetics
                through our contact page or visit one of our clinic branches.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
