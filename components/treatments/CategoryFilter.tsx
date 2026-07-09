"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Skin Care",
  "Laser",
  "Injectables",
  "Hair",
  "Body",
  "Facial",
  "Anti Aging",
];

interface CategoryFilterProps {
  selected?: string;
  onChange?: (category: string) => void;
}

export default function CategoryFilter({
  selected = "All",
  onChange,
}: CategoryFilterProps) {
  return (
    <section className="pb-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap justify-start sm:justify-center gap-3">
          {categories.map((category) => {
            const active = selected === category;

            return (
              <button
                key={category}
                onClick={() => onChange?.(category)}
                className={cn(
                  "group inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-medium transition-all duration-300",
                  active
                    ? "border-rose-500 bg-linear-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-200"
                    : "border-neutral-200 bg-white text-neutral-700 hover:-translate-y-0.5 hover:border-rose-300 hover:text-rose-500 hover:shadow-md",
                )}
              >
                <Sparkles
                  size={16}
                  className={cn(
                    active
                      ? "text-white"
                      : "text-rose-400 group-hover:text-rose-500",
                  )}
                />

                {category}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
