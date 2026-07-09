"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { usePathname } from "next/navigation";

export default function FloatingActions() {
  const pathname = usePathname();
  const [showTopButton, setShowTopButton] = useState(false);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 260);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {showTopButton && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 left-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-500 shadow-lg shadow-rose-100 transition hover:-translate-y-1 hover:bg-rose-50 hover:text-rose-600"
        >
          <ArrowUp size={20} />
        </button>
      )}

      <Link
        href="https://wa.me/923001234567?text=Hi%20Desire%20Aesthetics%2C%20I%20want%20to%20book%20a%20consultation."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-500 shadow-lg shadow-rose-100 transition hover:-translate-y-1 hover:bg-rose-50 hover:text-rose-600 sm:h-auto sm:w-auto sm:gap-3 sm:px-4 sm:py-3 sm:text-sm sm:font-medium sm:text-neutral-800 sm:hover:text-rose-500"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white shadow-md shadow-rose-200 sm:h-9 sm:w-9">
          <FaWhatsapp size={18} />
        </span>
        <span className="hidden sm:inline">WhatsApp Us</span>
      </Link>
    </>
  );
}
