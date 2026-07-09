"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-5 z-100 px-4">
        <div
          className={`mx-auto max-w-7xl rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-white/80 shadow-xl border border-white/40"
              : "bg-white/40 border border-white/30"
          } backdrop-blur-2xl`}
        >
          <div className="flex items-center justify-between px-6 lg:px-8 py-4">
            {/* Logo */}
            <Link
              href="/"
              className="text-xl font-semibold tracking-wide text-neutral-900"
            >
              Desire Aesthetics
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-neutral-700 transition hover:text-rose-500"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-rose-500 bg-rose-500 px-4 py-2 font-medium text-white shadow-lg transition-all duration-300 ease-in-out hover:bg-white hover:text-rose-500 hover:shadow-xl sm:w-auto"
              >
                Book Consultation
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="#treatments"
                className="rounded-full border border-rose-200 bg-white px-4 py-2 font-medium text-neutral-800 transition hover:border-rose-400 hover:bg-rose-50 text-center"
              >
                Explore Treatments
              </Link>
            </div> */}

            {/* Desktop CTA */}
            <div className="hidden lg:flex">
              <Link
                href="/appointment"
                className="group inline-flex items-center justify-center rounded-full border border-transparent bg-black px-6 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-rose-500 hover:bg-white hover:text-rose-500 hover:shadow-xl"
              >
                Book Consultation
              </Link>
            </div>

            {/* Mobile Button */}
            <button
              type="button"
              aria-label="Toggle navigation"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="rounded-full p-2 text-neutral-800 transition hover:bg-neutral-100 lg:hidden"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-x-4 top-24 z-90 transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-4 pointer-events-none opacity-0"
        }`}
      >
        <div className="rounded-3xl border border-white/30 bg-white/80 backdrop-blur-2xl p-6 shadow-2xl">
          <nav className="flex flex-col gap-5">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-neutral-700 font-medium hover:text-rose-500 transition"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/appointment"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-black px-5 py-3 text-center text-white"
            >
              Book Consultation
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
