"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";
import { instagramPosts } from "@/data/instagram";

export default function InstagramGallery() {
  return (
    <section className="relative overflow-hidden py-18">
      {/* Background */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-rose-200/20 blur-[120px]" />
      <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-pink-200/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-rose-500">
            Follow Our Journey
          </p>

          <h2 className="font-serif text-4xl md:text-5xl text-neutral-900">
            Beauty in Every
            <span className="italic text-rose-500"> Frame</span>
          </h2>

          <p className="mt-6 text-lg text-neutral-600">
            Explore real client transformations, treatment highlights and behind
            the scenes from Desire Aesthetics.
          </p>
        </div>

        {/* Gallery */}

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
            >
              <Link
                href={post.href}
                target="_blank"
                className="group block overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={post.image}
                    alt="Instagram Post"
                    fill
                    sizes="(max-width:768px) 50vw, (max-width:1024px) 33vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Gradient */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                  {/* Reel */}

                  {post.reel && (
                    <div className="absolute left-4 top-4 rounded-full bg-black/70 p-2 backdrop-blur-md">
                      <Play className="h-4 w-4 fill-white text-white" />
                    </div>
                  )}

                  {/* Instagram */}

                  <div className="absolute right-4 top-4 rounded-full bg-white/90 p-2 shadow backdrop-blur-md">
                    <FaInstagram className="text-lg text-rose-500" />
                  </div>

                  {/* Hover */}

                  <div className="absolute inset-x-0 bottom-5 flex translate-y-6 justify-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-xl">
                      View on Instagram
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}

        <div className="mt-16 flex justify-center">
          <Link
            href="https://instagram.com/desireaesthetics"
            target="_blank"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-8 py-4 font-medium text-white shadow-xl transition hover:scale-105"
          >
            <FaInstagram className="text-xl" />
            Follow @desireaesthetics
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
