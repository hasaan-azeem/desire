export default function TermsAndConditions() {
  return (
    <section className="bg-gradient-to-b from-rose-50 via-white to-white">
      {/* Hero */}
      <div className="pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
            Legal
          </span>

          <h1 className="mt-6 font-serif text-4xl text-neutral-900 sm:text-5xl lg:text-6xl">
            Terms &amp; Conditions
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
            These Terms &amp; Conditions govern your use of the Desire
            Aesthetics website and the services we provide. By accessing our
            website or booking an appointment, you agree to these terms.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="pb-20">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-rose-100 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
          <div className="space-y-10">
            {[
              {
                title: "Acceptance of Terms",
                content:
                  "By accessing this website or using our services, you agree to these Terms & Conditions. If you do not agree, please discontinue use of our website and services.",
              },
              {
                title: "Medical Consultation",
                content:
                  "Information on this website is for general informational purposes only and should not be considered medical advice. Every treatment begins with a professional consultation.",
              },
              {
                title: "Appointments",
                content:
                  "Appointment requests submitted through our website are subject to availability and confirmation by our clinic team.",
              },
              {
                title: "Cancellation & Rescheduling",
                content:
                  "Please notify us as early as possible if you need to cancel or reschedule your appointment. We reserve the right to modify appointments when necessary.",
              },
              {
                title: "Treatment Results",
                content:
                  "Results vary from person to person based on skin type, medical history, lifestyle, and adherence to aftercare instructions.",
              },
              {
                title: "Payments",
                content:
                  "Treatment prices and promotional offers may change without prior notice. Final pricing will be confirmed during consultation.",
              },
              {
                title: "Website Content",
                content:
                  "All content, branding, logos, images, and text on this website are the property of Desire Aesthetics unless otherwise stated. Unauthorized use is prohibited.",
              },
              {
                title: "Limitation of Liability",
                content:
                  "Desire Aesthetics is not liable for indirect or consequential damages resulting from the use of this website or our services, except where required by applicable law.",
              },
              {
                title: "Changes to These Terms",
                content:
                  "We may update these Terms & Conditions at any time. Any changes will be posted on this page with a revised effective date.",
              },
              {
                title: "Contact Us",
                content:
                  "If you have any questions regarding these Terms & Conditions, please contact our team through the Contact page or visit one of our clinic branches.",
              },
            ].map((section) => (
              <section key={section.title}>
                <h2 className="font-serif text-2xl text-neutral-900">
                  {section.title}
                </h2>

                <p className="mt-4 leading-8 text-neutral-600">
                  {section.content}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
