import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/pages/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { images, journals } from "@/data/site";
import { unsplash } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description: "Editorial notes on luxury Indian menswear, wedding styling, and craft."
};

export default function JournalPage() {
  return (
    <main>
      <PageHero
        eyebrow="Journal"
        title="Notes from the atelier."
        intro="Short editorial essays on modern Indian formalwear, wedding wardrobe planning, fabric, silhouette, and the psychology of arrival."
        image={images.tailoring}
      />

      <section className="bg-ivory py-24 text-matte sm:py-32">
        <div className="container-lux grid gap-8 lg:grid-cols-[0.45fr_1fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-5 !text-bronze">Editorial Desk</p>
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
              Dress with context.
            </h2>
          </Reveal>

          <div className="space-y-6">
            {journals.map((article, index) => (
              <Reveal key={article.title} delay={index * 0.06}>
                <article className="grid gap-6 border-b border-matte/10 pb-6 md:grid-cols-[280px_1fr] md:items-center">
                  <div className="relative aspect-[4/3] overflow-hidden bg-matte">
                    <Image
                      src={unsplash(article.image, 900)}
                      alt={article.title}
                      fill
                      sizes="(min-width: 768px) 280px, 92vw"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-bronze">
                      {article.category} / {article.date}
                    </p>
                    <h3 className="font-serif text-4xl leading-tight text-balance sm:text-5xl">
                      {article.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-matte/62">
                      {article.excerpt}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
