"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { lookbook } from "@/data/site";
import { unsplash } from "@/lib/utils";

export function LookbookCarousel() {
  return (
    <Swiper
      slidesPerView="auto"
      spaceBetween={18}
      grabCursor
      className="!px-4 sm:!px-8 lg:!px-[calc((100vw-1440px)/2+2rem)]"
    >
      {lookbook.map((item) => (
        <SwiperSlide key={item.title} className="!w-[82vw] max-w-[620px]">
          <article className="group relative aspect-[4/5] overflow-hidden bg-matte">
            <Image
              src={unsplash(item.image, 1500)}
              alt={item.title}
              fill
              sizes="(min-width: 1024px) 620px, 82vw"
              className="object-cover transition-transform duration-1000 ease-cinematic group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-champagne/78">
                {item.chapter}
              </p>
              <h3 className="font-serif text-4xl leading-none sm:text-5xl">{item.title}</h3>
              <p className="mt-4 max-w-md text-sm leading-6 text-ivory/62">{item.line}</p>
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
