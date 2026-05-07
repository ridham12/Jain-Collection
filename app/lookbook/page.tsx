import type { Metadata } from "next";
import { LookbookCarousel } from "@/components/pages/lookbook-carousel";
import { PageHero } from "@/components/pages/page-hero";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";
import { images, lookbook } from "@/data/site";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "A cinematic editorial lookbook for Jain Collections menswear."
};

export default function LookbookPage() {
  return (
    <main>
      <PageHero
        eyebrow="Lookbook"
        title="A fashion film in still frames."
        intro="Campaign chapters built around arrival, texture, posture, and shadow. Swipe through the Jain Collections mood before the fitting begins."
        image={images.modernSuit}
      />

      <section className="overflow-hidden bg-charcoal py-24 text-ivory sm:py-32">
        <Reveal className="container-lux mb-12 max-w-4xl">
          <p className="eyebrow mb-5">Campaign Frames</p>
          <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
            Swipe slowly. Every look needs a little silence.
          </h2>
        </Reveal>
        <LookbookCarousel />
      </section>

      <section className="bg-matte py-24 text-ivory sm:py-32">
        <div className="container-lux grid gap-5 md:grid-cols-2">
          {lookbook.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className={`${index % 2 ? "md:mt-24" : ""}`}>
                <ImageFrame
                  src={item.image}
                  alt={item.title}
                  className="aspect-[4/5]"
                  sizes="(min-width: 768px) 46vw, 92vw"
                />
                <div className="mt-6 max-w-xl">
                  <p className="mb-3 text-xs uppercase tracking-[0.18em] text-champagne/70">
                    {item.chapter}
                  </p>
                  <h3 className="font-serif text-4xl leading-none sm:text-5xl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-ivory/58">{item.line}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
