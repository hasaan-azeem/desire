"use client";

import Link, { LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useTransitionLoader } from "./TransitionProvider";

interface TransitionLinkProps
  extends LinkProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  children: React.ReactNode;
}

export default function TransitionLink({
  href,
  children,
  onClick,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();
  const { startTransition } = useTransitionLoader();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (onClick) {
      onClick(e);
    }

    if (e.defaultPrevented) return;

    startTransition(() => {
      router.push(href.toString());
    });
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      prefetch
      {...props}
    >
      {children}
    </Link>
  );
}