"use client";

import { useState } from "react";

import Hero from "@/components/treatments/Hero";
import SearchBar from "@/components/treatments/SearchBar";
import CategoryFilter from "@/components/treatments/CategoryFilter";
import TreatmentsGrid from "@/components/treatments/TreatmentsGrid";
import FAQ from "@/components/layout/FAQ";
import { homeFAQs } from "@/data/faqs";
import CTA from "@/components/layout/CTA";
import Testimonials from "@/components/home/Testimonials";
import Choose from "@/components/home/Choose";

export default function TreatmentsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <main className="overflow-x-hidden">
      <Hero />

      <section className="relative py-18">
        <div className="absolute inset-0 bg-linear-to-b from-rose-50/40 via-white to-white" />

        <div className="relative mx-auto max-w-7xl px-2">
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
          <div className="mt-5 sm:mt-8">
            <Choose />
            <Testimonials />
            <CTA />
            <FAQ
              faqs={homeFAQs}
              title="Everything You"
              highlight="Need to Know"
              description="Find answers to the most common questions about our treatments, consultations and appointments."
            />
          </div>
        </div>
      </section>
    </main>
  );
}
