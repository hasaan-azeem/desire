"use client";

import { useMemo } from "react";

import { treatments } from "@/data/treatments";
import TreatmentCard from "./TreatmentCard";

interface Props {
  search?: string;
  category?: string;
}

export default function TreatmentsGrid({
  search = "",
  category = "All",
}: Props) {
  const keyword = search.toLowerCase();

  const filteredTreatments = useMemo(() => {
    return treatments.filter((treatment) => {
      const matchesSearch =
        treatment.title.toLowerCase().includes(keyword) ||
        treatment.description.toLowerCase().includes(keyword) ||
        treatment.category.toLowerCase().includes(keyword);

      const matchesCategory =
        category === "All" || treatment.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [keyword, category]);

  return (
    <section className="pb-18">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-serif text-3xl">Treatments</h2>

          <span className="rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-500">
            {filteredTreatments.length} Treatments
          </span>
        </div>

        {filteredTreatments.length === 0 ? (
          <div className="rounded-[30px] border border-dashed border-rose-200 bg-rose-50/30 py-24 text-center">
            <h3 className="font-serif text-2xl sm:text-3xl">No Treatments Found</h3>

            <p className="mt-3 text-neutral-600">
              Try another search keyword or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredTreatments.map((treatment) => (
              <TreatmentCard key={treatment.slug} {...treatment} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
