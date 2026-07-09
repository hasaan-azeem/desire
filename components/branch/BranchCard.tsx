"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  ArrowRight,
} from "lucide-react";

import { Branch } from "@/data/branch-data";

interface Props {
  branch: Branch;
  index: number;
}

export default function BranchCard({
  branch,
  index,
}: Props) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay: index * 0.15,
        duration: 0.6,
      }}
      whileHover={{
        y: -8,
      }}
      className="group overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-lg transition-all duration-500 hover:shadow-2xl"
    >
      {/* Image */}

      <div className="relative h-60 overflow-hidden">
        <Image
          src={branch.image}
          alt={branch.name}
          fill
          sizes=""
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent" />

        <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 backdrop-blur">
          <h3 className="font-serif text-lg">
            {branch.name}
          </h3>
        </div>
      </div>

      {/* Content */}

      <div className="space-y-4 p-6">

        <div className="flex gap-3">

          <MapPin
            size={18}
            className="mt-1 text-rose-500"
          />

          <p className="text-sm leading-6 text-neutral-600">
            {branch.address}
          </p>

        </div>

        <div className="flex gap-3">

          <Phone
            size={18}
            className="text-rose-500"
          />

          <p className="font-medium">
            {branch.phone}
          </p>

        </div>

        <div className="flex gap-3">

          <Clock
            size={18}
            className="text-rose-500"
          />

          <p className="text-sm text-neutral-600">
            {branch.hours}
          </p>

        </div>

        <Link
          href={branch.map}
          target="_blank"
          className="inline-flex items-center gap-2 font-medium text-rose-500 transition hover:gap-3"
        >
          View Details

          <ArrowRight size={16} />
        </Link>

      </div>
    </motion.article>
  );
}