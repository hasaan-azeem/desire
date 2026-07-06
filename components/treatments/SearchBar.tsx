"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
}

const categories = [
  "All",
  "Skin Care",
  "Laser",
  "Injectables",
  "Hair",
  "Facial",
  "Anti Aging",
  "Wellness",
];

export default function SearchBar({
  search,
  setSearch,
  category,
  setCategory,
}: SearchBarProps) {
  return (
    <section className="-mt-14 relative z-20 pb-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-[30px] border border-rose-100 bg-white p-6 shadow-xl lg:p-8">
          <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
            <div className="relative">
              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400"
                size={20}
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search treatments..."
                className="h-14 w-full rounded-2xl border border-neutral-200 pl-14 pr-5 outline-none transition focus:border-rose-400"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-14 cursor-pointer rounded-2xl border border-neutral-200 px-5 outline-none transition focus:border-rose-400"
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}
