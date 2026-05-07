import Image from "next/image";
import { unsplash } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  align?: "left" | "center";
};

export function PageHero({ eyebrow, title, intro, image, align = "left" }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-matte px-0 pb-14 pt-32 text-ivory sm:pb-20">
      <Image
        src={unsplash(image, 2200)}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.86),rgba(10,10,10,0.28)_55%,rgba(10,10,10,0.74)),linear-gradient(180deg,rgba(10,10,10,0.2),rgba(10,10,10,0.92))]" />
      <div className={`container-lux relative z-10 ${align === "center" ? "text-center" : ""}`}>
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1
          className={`font-serif text-6xl leading-none text-balance sm:text-8xl lg:text-9xl ${
            align === "center" ? "mx-auto max-w-6xl" : "max-w-6xl"
          }`}
        >
          {title}
        </h1>
        <p
          className={`mt-7 max-w-2xl text-base leading-8 text-ivory/68 ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {intro}
        </p>
      </div>
    </section>
  );
}
