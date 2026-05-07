import type { Metadata } from "next";
import { PageHero } from "@/components/pages/page-hero";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "The Jain Collections atelier philosophy and menswear direction."
};

const principles = [
  "Heritage without costume.",
  "Tailoring before decoration.",
  "Quiet gold, never loud gold.",
  "Every event has its own silhouette.",
  "The groom is styled as a protagonist."
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Jain Collections"
        title="Royal Indian menswear with a modern editorial pulse."
        intro="Jain Collections is imagined as a private menswear house for grooms and families who want cultural depth, fashion discipline, and a wardrobe that feels remembered."
        image={images.palaceCourtyard}
      />

      <section className="bg-charcoal py-24 text-ivory sm:py-32">
        <div className="container-lux grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <ImageFrame
              src={images.sherwaniDetail}
              alt="Sherwani craft detail"
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, 92vw"
            />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-5">Atelier Philosophy</p>
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
              We design for posture, procession, and portrait.
            </h2>
            <p className="mt-6 text-base leading-8 text-ivory/62">
              The Jain Collections language balances royal Indian codes with clean
              contemporary proportion. Sherwanis, bandhgalas, tuxedos, and Jodhpuri
              sets are treated as one wardrobe system rather than isolated outfits.
            </p>
            <div className="mt-10 grid gap-3">
              {principles.map((principle) => (
                <div
                  key={principle}
                  className="border border-ivory/10 bg-white/[0.035] px-5 py-4 font-serif text-2xl text-champagne"
                >
                  {principle}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
