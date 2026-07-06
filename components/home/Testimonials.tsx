import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-18 -mt-18">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-rose-100 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-pink-100 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 uppercase tracking-[0.3em] text-sm font-semibold text-rose-500">
            What Our Clients Say
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">
            Trusted by
            <span className="italic text-rose-500"> Thousands</span>
          </h2>
        </div>

        {/* First Row */}
        <InfiniteMovingCards
          items={testimonials}
          direction="left"
          speed="slow"
        />

        {/* Second Row */}
        <InfiniteMovingCards
          items={[...testimonials].reverse()}
          direction="right"
          speed="slow"
          className="mt-6"
        />
      </div>
    </section>
  );
}
