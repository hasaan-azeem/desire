"use client";

import TransitionLink from "@/components/transition/TransitionLink";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments" },
  // { label: "Branches", href: "/branches" },
  // { label: "Gallery", href: "/gallery" },
  // { label: "Reviews", href: "/reviews" },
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
            <TransitionLink
              href="/"
              className="text-xl font-semibold tracking-wide text-neutral-900"
            >
              Desire Aesthetics
            </TransitionLink>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((item) => (
                <TransitionLink
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-neutral-700 transition hover:text-rose-500"
                >
                  {item.label}
                </TransitionLink>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex">
              <TransitionLink
                href="/appointment"
                className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-neutral-800"
              >
                Book Consultation
              </TransitionLink>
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
              <TransitionLink
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-neutral-700 font-medium hover:text-rose-500 transition"
              >
                {item.label}
              </TransitionLink>
            ))}

            <TransitionLink
              href="/appointment"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-black px-5 py-3 text-center text-white"
            >
              Book Consultation
            </TransitionLink>
          </nav>
        </div>
      </div>
    </>
  );
}
