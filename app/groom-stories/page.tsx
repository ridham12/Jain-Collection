import type { Metadata } from "next";
import { PageHero } from "@/components/pages/page-hero";
import { ImageFrame } from "@/components/ui/image-frame";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { groomMoments, images } from "@/data/site";

export const metadata: Metadata = {
  title: "Groom Stories",
  description:
    "Wedding styling stories for mehendi, baraat, reception, cocktail, and ceremony wardrobes."
};

export default function GroomStoriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Groom Stories"
        title="A wedding wardrobe with cinematic continuity."
        intro="From the first garden ritual to the final after-dark portrait, each groom story is paced as an emotional sequence."
        image={images.ceremony}
      />

      <section className="bg-matte py-24 text-ivory sm:py-32">
        <div className="container-lux">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="eyebrow mb-5">Four Acts</p>
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
              The outfit changes, the presence does not.
            </h2>
          </Reveal>

          <div className="mt-20 grid gap-5 lg:grid-cols-4">
            {groomMoments.map((moment, index) => (
              <Reveal key={moment.event} delay={index * 0.06}>
                <article className="group h-full border border-ivory/10 bg-white/[0.035]">
                  <ImageFrame
                    src={moment.image}
                    alt={moment.event}
                    className="aspect-[3/4]"
                    sizes="(min-width: 1024px) 24vw, 92vw"
                  />
                  <div className="p-5">
                    <p className="mb-4 text-xs uppercase tracking-[0.2em] text-champagne/72">
                      Act {index + 1} / {moment.event}
                    </p>
                    <h3 className="font-serif text-4xl leading-none">{moment.title}</h3>
                    <p className="mt-5 text-sm leading-7 text-ivory/58">{moment.copy}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 grid gap-8 border-t border-ivory/10 pt-14 lg:grid-cols-[0.8fr_0.45fr] lg:items-center">
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
              Bring the entire wedding calendar into one fitting conversation.
            </h2>
            <div>
              <p className="mb-7 text-sm leading-7 text-ivory/58">
                We style the groom, brothers, fathers, and select family looks so the
                visual language of the wedding feels intentional from every angle.
              </p>
              <MagneticButton href="/appointment" variant="light">
                Reserve The Story Session
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
