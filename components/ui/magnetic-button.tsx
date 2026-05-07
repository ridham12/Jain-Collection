"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "dark" | "light" | "ghost";
  icon?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function MagneticButton({
  href,
  children,
  className,
  variant = "dark",
  icon = true,
  type = "button",
  onClick
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const base =
    "group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-500 ease-cinematic focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";

  const variants = {
    dark: "border-champagne/25 bg-ivory text-matte hover:bg-champagne",
    light: "border-ivory/18 bg-white/8 text-ivory backdrop-blur-xl hover:border-champagne/45 hover:bg-white/12",
    ghost: "border-transparent bg-transparent text-ivory hover:border-champagne/30 hover:bg-white/8"
  };

  const handleMove = (event: React.MouseEvent) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setOffset({
      x: (event.clientX - rect.left - rect.width / 2) * 0.16,
      y: (event.clientY - rect.top - rect.height / 2) * 0.16
    });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const content = (
    <span
      className="relative z-10 inline-flex items-center gap-3 transition-transform duration-500 ease-cinematic"
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      {children}
      {icon ? (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </span>
  );

  if (href) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        prefetch={false}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={cn(base, variants[variant], className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(base, variants[variant], className)}
    >
      {content}
    </button>
  );
}
