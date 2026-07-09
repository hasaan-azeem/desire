"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { beforeAfterData } from "@/data/before-after";
import BeforeAfterCard from "./BeforeAfterCard";

export default function BeforeAfter() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    watchDrag: false, // Disable carousel dragging
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="relative overflow-hidden py-18 lg:py-18 mb-10">
      {/* Background */}
      <div className="pointer-events-none absolute left-0 top-10 h-96 w-96 rounded-full bg-pink-200/20 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-rose-200/20 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
            Real Results, Real People
          </p>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl">
            Visible Results
            <span className="block italic text-rose-500">
              You Can Feel & See
            </span>
          </h2>
        </div>

        {/* Carousel */}
        <div
          ref={emblaRef}
          className="overflow-hidden touch-pan-y select-none pb-10"
        >
          <div className="flex">
            {beforeAfterData.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="min-w-0 flex-[0_0_100%] px-3 md:flex-[0_0_50%] xl:flex-[0_0_33.333%]"
              >
                <BeforeAfterCard {...item} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="relative z-20 flex justify-center gap-10">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-200 bg-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-rose-500 hover:text-white active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-200 bg-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-rose-500 hover:text-white active:scale-95 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
