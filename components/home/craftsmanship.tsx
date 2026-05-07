import { images } from "@/data/site";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";

const details = [
  {
    title: "Embroidery With Distance",
    copy: "Texture designed to read from a baraat entrance and still reward a close portrait.",
    image: images.sherwaniDetail
  },
  {
    title: "Hand-Finished Surfaces",
    copy: "Buttons, collars, linings, and cuffs resolved with the discipline of bespoke tailoring.",
    image: images.tailoring
  },
  {
    title: "Fabric Memory",
    copy: "Silks, velvets, jacquards, and wool blends chosen for movement, light, and ceremony.",
    image: images.loom
  }
];

export function Craftsmanship() {
  return (
    <section className="bg-matte py-24 text-ivory sm:py-32">
      <div className="container-lux">
        <Reveal className="grid gap-8 lg:grid-cols-[0.75fr_0.5fr] lg:items-end">
          <div>
            <p className="eyebrow mb-5">Fabric / Detail Storytelling</p>
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl lg:text-8xl">
              Luxury is the part that survives inspection.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-ivory/58">
            Macro details give the site its tactile rhythm: embroidery, stitching,
            sheen, shadow, and the quiet decisions that separate ceremonial clothing
            from costume.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {details.map((detail, index) => (
            <Reveal key={detail.title} delay={index * 0.08}>
              <article className="group">
                <ImageFrame
                  src={detail.image}
                  alt={detail.title}
                  className={`${index === 1 ? "aspect-[4/5] lg:mt-24" : "aspect-[4/5]"}`}
                  sizes="(min-width: 1024px) 30vw, 92vw"
                />
                <div className="mt-6 border-l border-champagne/25 pl-5">
                  <h3 className="font-serif text-4xl leading-tight">{detail.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ivory/58">{detail.copy}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
