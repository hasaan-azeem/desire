export default function ContactHero() {
  return (
    <section className="relative overflow-hidden mt-15 py-24">
        
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-pink-200/30 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
          Get In Touch
        </p>

        <h1 className="font-serif text-5xl md:text-6xl">
          Start Your
          <span className="block italic text-rose-500">Beauty Journey</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-gray-600">
          Have questions about our treatments? Contact Desire Aesthetics and
          book your personalized consultation today.
        </p>
      </div>
    </section>
  );
}
