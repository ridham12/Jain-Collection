import { groomMoments } from "@/data/site";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal } from "@/components/ui/reveal";

export function GroomExperience() {
  return (
    <section className="bg-matte py-24 text-ivory sm:py-32">
      <div className="container-lux">
        <Reveal className="max-w-4xl">
          <p className="eyebrow mb-5">The Groom Experience</p>
          <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl lg:text-8xl">
            Wardrobes composed like the scenes of a wedding film.
          </h2>
        </Reveal>

        <div className="mt-20 space-y-20 lg:space-y-28">
          {groomMoments.map((moment, index) => (
            <Reveal
              key={moment.event}
              className={`grid gap-8 lg:grid-cols-12 lg:items-center ${
                index % 2 ? "lg:[&>div:first-child]:col-start-8" : ""
              }`}
            >
              <div className="lg:col-span-5">
                <ImageFrame
                  src={moment.image}
                  alt={`${moment.event} styling mood`}
                  className="aspect-[4/5]"
                  sizes="(min-width: 1024px) 40vw, 92vw"
                />
              </div>
              <div
                className={`lg:col-span-5 ${
                  index % 2 ? "lg:col-start-2 lg:row-start-1" : "lg:col-start-8"
                }`}
              >
                <span className="mb-5 inline-flex rounded-full border border-champagne/25 px-4 py-2 text-xs uppercase tracking-[0.18em] text-champagne/78">
                  {moment.event}
                </span>
                <h3 className="font-serif text-4xl leading-tight text-balance sm:text-6xl">
                  {moment.title}
                </h3>
                <p className="mt-6 max-w-xl text-base leading-8 text-ivory/62">{moment.copy}</p>
                <p className="mt-8 border-l border-gold/45 pl-5 text-sm leading-7 text-champagne/75">
                  {moment.wardrobe}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
