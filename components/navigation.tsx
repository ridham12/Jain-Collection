"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Instagram, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { brand, images, navItems } from "@/data/site";
import { unsplash } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-cinematic ${
          scrolled
            ? "bg-matte/78 py-3 shadow-black-veil backdrop-blur-2xl"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container-lux flex items-center justify-between">
          <Link
            href="/"
            prefetch={false}
            aria-label="Jain Collections home"
            className="group flex items-center gap-3"
          >
            <span className="grid size-10 place-items-center rounded-full border border-champagne/25 bg-white/5 font-serif text-lg text-champagne transition-colors group-hover:border-champagne/55">
              JC
            </span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.22em] text-ivory/82 sm:block">
              Jain Collections
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/appointment"
              prefetch={false}
              className="hidden rounded-full border border-ivory/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory/78 transition hover:border-champagne/45 hover:text-ivory md:inline-flex"
            >
              Reserve
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              className="grid size-12 place-items-center rounded-full border border-ivory/15 bg-white/5 text-ivory backdrop-blur-xl transition hover:border-champagne/45 hover:bg-white/10"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[70] overflow-y-auto bg-matte text-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="absolute inset-0 bg-grain-soft" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="fixed right-5 top-5 z-20 grid size-12 place-items-center rounded-full border border-ivory/15 bg-white/8 backdrop-blur-xl transition hover:border-champagne/45"
            >
              <X className="size-5" />
            </button>

            <div className="container-lux relative z-10 grid min-h-svh gap-10 py-24 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-12">
              <nav aria-label="Primary menu">
                <p className="eyebrow mb-8">Private Atelier Menu</p>
                <div className="space-y-3">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.72,
                        delay: index * 0.06,
                        ease: [0.19, 1, 0.22, 1]
                      }}
                    >
                      <Link
                        href={item.href}
                        prefetch={false}
                        onClick={() => setOpen(false)}
                        className="group inline-flex overflow-hidden font-serif text-5xl leading-none text-ivory transition hover:text-champagne sm:text-7xl lg:text-8xl"
                      >
                        <span className="transition-transform duration-700 ease-cinematic group-hover:translate-x-4">
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </nav>

              <motion.aside
                initial={{ opacity: 0, x: 36 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.18, ease: [0.19, 1, 0.22, 1] }}
                className="relative overflow-hidden rounded-sm border border-ivory/10 bg-white/[0.035] p-5 shadow-black-veil"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={unsplash(images.sherwaniDetail, 1300)}
                    alt="Close detail of an ivory sherwani."
                    fill
                    sizes="(min-width: 1024px) 36vw, 88vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/18 to-transparent" />
                </div>
                <div className="relative -mt-28 space-y-7 p-5">
                  <p className="font-serif text-3xl leading-tight text-balance sm:text-4xl">
                    A groom should look remembered before he is photographed.
                  </p>
                  <div className="grid gap-3 text-sm text-ivory/65 sm:grid-cols-2">
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="size-4 text-champagne" />
                      {brand.city} Atelier
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Phone className="size-4 text-champagne" />
                      {brand.phone}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Instagram className="size-4 text-champagne" />
                      {brand.instagram}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays className="size-4 text-champagne" />
                      By appointment
                    </span>
                  </div>
                  <MagneticButton href="/appointment" onClick={() => setOpen(false)} variant="light">
                    Reserve Your Styling Experience
                  </MagneticButton>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
