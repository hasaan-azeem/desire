"use client";

import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

interface Review {
  quote: string;
  name: string;
  title: string;
}

interface Props {
  items: Review[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);

  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !scrollerRef.current) return;

    const children = Array.from(scrollerRef.current.children);

    children.forEach((item) => {
      const clone = item.cloneNode(true);
      scrollerRef.current?.appendChild(clone);
    });

    containerRef.current.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse",
    );

    const duration =
      speed === "fast" ? "18s" : speed === "normal" ? "35s" : "60s";

    containerRef.current.style.setProperty("--animation-duration", duration);

    setStart(true);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden max-w-full cursor-pointer",
        "mask-[linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className,
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max gap-6 py-3",
          start && "animate-scroll",
          pauseOnHover && "hover:paused",
        )}
      >
        {items.map((item, i) => (
          <li
            key={i}
            className="group relative w-85 shrink-0 rounded-3xl border border-rose-100 bg-white/80 p-7 backdrop-blur-xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl md:w-97.5"
          >
            {/* Google Badge */}

            <div className="mb-4 flex items-center justify-between">
              <div className="flex gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={18} fill="currentColor" />
                ))}
              </div>

              <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-500">
                Google Review
              </span>
            </div>

            <p className="line-clamp-5 text-[15px] leading-7 text-neutral-600">
              &quot;{item.quote}&quot;
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-rose-400 to-pink-500 font-semibold text-white">
                {item.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>

              <div>
                <h4 className="font-semibold text-neutral-900">{item.name}</h4>

                <p className="text-sm text-neutral-500">{item.title}</p>
              </div>
            </div>

            <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-rose-200 transition-all" />
          </li>
        ))}
      </ul>
    </div>
  );
}
