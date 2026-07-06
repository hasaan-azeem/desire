"use client";

// @ts-expect-error - no type declarations are available for this package.
import ReactCompareImage from "react-compare-image";
import { motion } from "framer-motion";

interface Props {
  title: string;
  sessions: string;
  before: string;
  after: string;
}

export default function BeforeAfterCard({
  title,
  sessions,
  before,
  after,
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35 }}
      className="overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-xl"
    >
      <div className="relative">
        <ReactCompareImage
          leftImage={before}
          rightImage={after}
          sliderLineColor="#ec4899"
          handle={<></>}
        />

        <span className="absolute left-4 top-4 rounded-full bg-black/70 px-4 py-1 text-xs font-medium text-white backdrop-blur">
          Before
        </span>

        <span className="absolute right-4 top-4 rounded-full bg-rose-500 px-4 py-1 text-xs font-medium text-white">
          After
        </span>
      </div>

      <div className="space-y-2 p-6">
        <h3 className="font-serif text-2xl">{title}</h3>

        <p className="text-sm text-neutral-500">{sessions}</p>
      </div>
    </motion.div>
  );
}