import Image from "next/image";
import Link from "next/link";
import { collections } from "@/data/site";
import { cn, unsplash } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function CollectionGrid() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 text-matte sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(166,124,82,0.16),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(15,61,46,0.12),transparent_25%)]" />
      <div className="container-lux relative z-10">
        <Reveal className="grid gap-7 lg:grid-cols-[0.8fr_0.5fr] lg:items-end">
          <div>
            <p className="eyebrow mb-5 !text-bronze">Interactive Collections</p>
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl lg:text-8xl">
              Not products. Personal mythology.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-matte/62 lg:justify-self-end">
            Every card is treated as a campaign frame: asymmetrical, tactile, and
            built for exploring silhouettes without flattening them into ecommerce.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-6">
          {collections.map((item, index) => (
            <Reveal
              key={item.slug}
              delay={index * 0.03}
              className={cn(index === 0 || index === 3 ? "md:col-span-4" : "md:col-span-2")}
            >
              <Link
                href="/collections"
                prefetch={false}
                className="group relative block min-h-[420px] overflow-hidden bg-matte text-ivory shadow-bronze-glow"
              >
                <Image
                  src={unsplash(item.image, index === 0 || index === 3 ? 1500 : 1000)}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 92vw"
                  className="object-cover transition duration-1000 ease-cinematic group-hover:scale-105 group-hover:opacity-82"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/28 to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-matte/10" />
                <div className="absolute left-5 top-5 rounded-full border border-ivory/20 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-ivory/65">
                  {item.event}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="mb-3 text-xs uppercase tracking-[0.18em] text-champagne/78">
                    {item.palette}
                  </p>
                  <h3 className="font-serif text-4xl leading-none sm:text-5xl">{item.title}</h3>
                  <p className="mt-4 max-w-md translate-y-2 text-sm leading-6 text-ivory/0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-ivory/62">
                    {item.mood}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
