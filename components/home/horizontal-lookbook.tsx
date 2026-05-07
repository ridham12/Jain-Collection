"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import { lookbook } from "@/data/site";
import { unsplash } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalLookbook() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.9,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-charcoal py-24 lg:h-svh lg:py-0">
      <div className="container-lux mb-12 lg:absolute lg:left-1/2 lg:top-16 lg:z-10 lg:-translate-x-1/2">
        <p className="eyebrow mb-4">Horizontal Lookbook</p>
        <div className="grid gap-5 lg:grid-cols-[0.8fr_0.5fr] lg:items-end">
          <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl lg:text-8xl">
            A procession of cinematic menswear.
          </h2>
          <p className="max-w-xl text-sm leading-7 text-ivory/58 lg:justify-self-end">
            Editorial chapters paced for scroll: ceremonial ivory, emerald interiors,
            midnight tuxedos, and sherwanis with the visual weight of royal arrival.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto px-4 pb-4 lg:flex lg:h-full lg:items-end lg:overflow-visible lg:pb-20 lg:pt-40">
        <div ref={trackRef} className="flex w-max gap-5 pr-6 lg:gap-8 lg:pl-[8vw]">
          {lookbook.map((item, index) => (
            <article
              key={item.title}
              className="group relative h-[68vh] w-[78vw] max-w-[520px] overflow-hidden bg-matte shadow-black-veil sm:w-[460px] lg:h-[66vh] lg:w-[520px]"
            >
              <Image
                src={unsplash(item.image, 1500)}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 520px, 78vw"
                className="object-cover transition-transform duration-1000 ease-cinematic group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/28 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-ivory/10" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="mb-7 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-champagne/78">
                  <span>{item.chapter}</span>
                  <span>{index === 0 ? "Procession" : "Editorial"}</span>
                </div>
                <h3 className="font-serif text-4xl leading-none sm:text-5xl">{item.title}</h3>
                <p className="mt-4 max-w-sm text-sm leading-6 text-ivory/62">{item.line}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
