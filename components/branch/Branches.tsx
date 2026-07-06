"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import BranchCard from "@/components/branch/BranchCard";
import { branches } from "@/data/branch-data";

export default function Branches() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-rose-50/30 to-white py-14 lg:py-22">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-rose-200/30 blur-[140px]" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-pink-200/20 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-rose-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-rose-500">
            Our Branches
          </span>

          <h2 className="mt-4 font-serif text-4xl text-neutral-900 md:text-5xl">
            Visit Us At{" "}
            <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent italic">
              Our Locations
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Experience luxury aesthetic treatments across our premium clinics.
            Every branch offers the same trusted care, advanced technology and
            highly qualified professionals.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {branches.map((branch, index) => (
            <BranchCard key={branch.id} branch={branch} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Link
            href="/branches"
            className="group inline-flex items-center gap-3 rounded-full bg-neutral-900 px-7 py-4 text-white transition-all duration-300 hover:bg-rose-500"
          >
            View All Branches
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
