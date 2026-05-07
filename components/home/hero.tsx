"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import SplitType from "split-type";
import { useEffect, useRef } from "react";
import { images } from "@/data/site";
import { unsplash } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/magnetic-button";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;

    let split: SplitType | undefined;

    const ctx = gsap.context(() => {
      if (!titleRef.current || !sectionRef.current) return;

      split = new SplitType(titleRef.current, {
        types: "lines,words",
        tagName: "span"
      });

      const words = titleRef.current.querySelectorAll(".word");
      gsap.set(words, { yPercent: 110, opacity: 0 });
      gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.045,
        delay: 0.35
      });

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(imageRef.current, {
          y: 120,
          scale: 1.16,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.to(contentRef.current, {
          y: -70,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }
    }, sectionRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-svh overflow-hidden bg-matte text-ivory"
      aria-label="Jain Collections hero"
    >
      <div ref={imageRef} className="absolute inset-0 scale-[1.05] will-change-transform">
        <Image
          src={unsplash(images.hero, 2200)}
          alt="Groom in an ivory sherwani walking through a luxury wedding setting."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(166,124,82,0.2),transparent_26%),linear-gradient(90deg,rgba(10,10,10,0.84),rgba(10,10,10,0.2)_52%,rgba(10,10,10,0.72)),linear-gradient(180deg,rgba(10,10,10,0.35),rgba(10,10,10,0.9))]" />

      <div
        ref={contentRef}
        className="container-lux relative z-10 flex min-h-svh items-end pb-14 pt-32 sm:pb-18 lg:pb-20"
      >
        <div className="grid w-full gap-10 lg:grid-cols-[1fr_360px] lg:items-end">
          <div className="max-w-6xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="eyebrow mb-6"
            >
              Royal Indian Couture / Modern Menswear
            </motion.p>
            <h1
              ref={titleRef}
              className="font-serif text-6xl leading-[0.9] text-balance text-ivory sm:text-8xl md:text-9xl xl:text-[9rem]"
            >
              Crafted For The Modern Maharaja
            </h1>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.19, 1, 0.22, 1] }}
              className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center"
            >
              <MagneticButton href="/appointment">Reserve Your Styling Experience</MagneticButton>
              <p className="max-w-md text-sm leading-7 text-ivory/62">
                Sherwanis, bandhgalas, tuxedos, Jodhpuri sets, and complete wedding
                wardrobes curated like a private cinematic commission.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: [0.19, 1, 0.22, 1] }}
            className="hidden border-l border-ivory/18 pl-7 lg:block"
          >
            <p className="font-serif text-4xl leading-tight text-champagne">
              Ceremony, cocktail, reception, and every remembered arrival.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-5 text-xs uppercase tracking-[0.16em] text-ivory/45">
              <span>Made to measure</span>
              <span>Wedding styling</span>
              <span>Royal silhouettes</span>
              <span>Private fittings</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
