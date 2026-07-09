"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

interface PageLoaderProps {
  loading: boolean;
}

export default function PageLoader({ loading }: PageLoaderProps) {
  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[radial-gradient(circle_at_center,#ffffff_0%,#fcfbf9_70%,#f7f5f2_100%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* Soft Glow */}
          <motion.div
            className="absolute h-64 w-64 rounded-full bg-[#C9A227]/10 blur-3xl"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.25, 0.45, 0.25],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Rotating Ring */}
          <motion.div
            className="absolute h-32 w-32 rounded-full border border-[#C9A227]/25"
            animate={{ rotate: 360 }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Image
              src="/logo.png"
              alt="Desire Aesthetics"
              width={90}
              height={90}
              priority
              className="select-none"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}