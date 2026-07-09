"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  title?: string;
  highlight?: string;
  description?: string;
  faqs: FAQItem[];
  className?: string;
}

export default function FAQ({
  title = "Everything You",
  highlight = "Need to Know",
  description = "Find answers to the most common questions about our treatments, consultations and appointments.",
  faqs,
  className = "",
}: FAQProps) {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section
      className={`relative overflow-hidden bg-linear-to-b from-white via-rose-50/30 to-white py-14 sm:py-16 lg:py-18 xl:py-20 ${className}`}
    >
      {/* Background */}
      <div className="absolute -left-40 top-10 h-72 w-72 rounded-full bg-rose-200/20 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-pink-200/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}

        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-rose-500 sm:text-sm">
            Frequently Asked Questions
          </p>

          <h2 className="font-serif text-3xl leading-tight text-neutral-900 sm:text-4xl lg:text-5xl">
            {title} <span className="italic text-rose-500">{highlight}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
            {description}
          </p>
        </div>

        {/* FAQ */}

        <div className="mx-auto max-w-4xl space-y-4 sm:space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = active === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md sm:rounded-3xl"
              >
                <button
                  onClick={() => setActive(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-7 sm:py-6 cursor-pointer"
                >
                  <span className="text-base font-semibold leading-7 text-neutral-900 sm:text-lg">
                    {faq.question}
                  </span>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0"
                  >
                    <ChevronDown
                      size={22}
                      className="text-rose-500 sm:h-6 sm:w-6"
                    />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="border-t border-rose-100 px-5 pb-6 pt-5 text-sm leading-7 text-neutral-600 sm:px-7 sm:pb-7 sm:text-base sm:leading-8">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
