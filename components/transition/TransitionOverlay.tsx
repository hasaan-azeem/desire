"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useTransitionLoader } from "./TransitionProvider";

export default function TransitionOverlay() {
  const { loading } = useTransitionLoader();

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#FCFBF9]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.35,
          }}
        >
          {/* Soft Background Glow */}
          <motion.div
            className="absolute h-[380px] w-[380px] rounded-full bg-[#D4AF37]/10 blur-3xl"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Rotating Ring */}
          <motion.div
            className="absolute h-36 w-36 rounded-full border border-[#D4AF37]/20"
            animate={{
              rotate: 360,
            }}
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
              width={110}
              height={110}
              priority
              draggable={false}
              className="select-none"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}