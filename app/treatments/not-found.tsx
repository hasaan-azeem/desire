"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-b from-rose-50 via-white to-white px-4">
      {/* Background Glow */}
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose-200/30 blur-[120px]" />
      <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-pink-200/20 blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-10 rounded-[36px] border border-rose-100 bg-white/80 p-8 shadow-2xl backdrop-blur-lg md:flex-row md:p-12">
        {/* Illustration */}
        <div className="flex flex-1 justify-center">
          <Image
            src="/images/not-found.webp"
            alt="Page Not Found"
            width={450}
            height={450}
            priority
            className="h-auto w-full max-w-sm"
          />
        </div>

        {/* Content */}
        <div className="flex-1 text-center md:text-left">
          <span className="inline-flex rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-600">
            Error 404
          </span>

          <h1 className="mt-6 font-serif text-4xl text-neutral-900 sm:text-5xl">
            Page Not Found
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-neutral-600 sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist, may have been
            moved, or the URL may be incorrect. You can return to the homepage
            or browse our treatments.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-rose-500 to-pink-500 px-6 py-3 font-medium text-white shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Home className="h-5 w-5" />
              Back to Home
            </Link>

            <Link
              href="/treatments"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-rose-200 bg-white px-6 py-3 font-medium text-neutral-800 transition hover:border-rose-400 hover:bg-rose-50"
            >
              <Search className="h-5 w-5" />
              Browse Treatments
            </Link>
          </div>

          <button
            onClick={() => window.history.back()}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-rose-500 transition hover:text-rose-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}
