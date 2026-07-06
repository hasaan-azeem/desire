"use client";

import { useState } from "react";

import Hero from "@/components/treatments/Hero";
import SearchBar from "@/components/treatments/SearchBar";
import CategoryFilter from "@/components/treatments/CategoryFilter";
import TreatmentsGrid from "@/components/treatments/TreatmentsGrid";
import CTA from "@/components/home/CTA";

export default function TreatmentsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <main className="overflow-x-hidden">
      <Hero />

      <section className="relative py-18">
        <div className="absolute inset-0 bg-linear-to-b from-rose-50/40 via-white to-white" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mb-10 space-y-6">
            <SearchBar
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
            />

            <CategoryFilter selected={category} onChange={setCategory} />
          </div>

          <TreatmentsGrid search={search} category={category} />
        </div>
      </section>

      <CTA />
    </main>
  );
}
