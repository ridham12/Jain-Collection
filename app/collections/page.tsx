import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/pages/page-hero";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { collections, images } from "@/data/site";
import { unsplash } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Editorial menswear collections across sherwanis, indo-westerns, tuxedos, bandhgalas, Jodhpuri sets, and casual luxury."
};

export default function CollectionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="The Collection Rooms"
        title="Couture for every royal entrance."
        intro="A curated menswear catalog presented like a set of campaign rooms, with each silhouette shaped around ceremony, posture, light, and memory."
        image={images.palaceNight}
      />

      <section className="bg-ivory py-24 text-matte sm:py-32">
        <div className="container-lux">
          <div className="space-y-16">
            {collections.map((item, index) => {
              const reverse = index % 2 === 1;
              return (
                <Reveal
                  key={item.slug}
                  className={`grid gap-8 border-b border-matte/10 pb-16 lg:grid-cols-12 lg:items-center ${
                    reverse ? "lg:[&>div:first-child]:col-start-8" : ""
                  }`}
                >
                  <div className="lg:col-span-5">
                    <div className="group relative aspect-[4/5] overflow-hidden bg-matte shadow-bronze-glow">
                      <Image
                        src={unsplash(item.image, 1500)}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 40vw, 92vw"
                        className="object-cover transition-transform duration-1000 ease-cinematic group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-matte/76 via-transparent to-transparent" />
                    </div>
                  </div>
                  <div
                    className={`lg:col-span-5 ${
                      reverse ? "lg:col-start-2 lg:row-start-1" : "lg:col-start-8"
                    }`}
                  >
                    <p className="mb-5 text-xs uppercase tracking-[0.2em] text-bronze">
                      {item.event} / {item.palette}
                    </p>
                    <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
                      {item.title}
                    </h2>
                    <p className="mt-6 max-w-xl text-base leading-8 text-matte/64">
                      {item.mood}. Styled for the groom who wants cultural gravity,
                      modern proportion, and a look that holds up in every photograph.
                    </p>
                    <MagneticButton href="/appointment" className="mt-8">
                      Curate This Direction
                    </MagneticButton>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
