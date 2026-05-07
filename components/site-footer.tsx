import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { brand, images, navItems } from "@/data/site";
import { unsplash } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-matte pt-24 text-ivory sm:pt-32">
      <div className="absolute inset-0 opacity-55">
        <Image
          src={unsplash(images.palaceHall, 1900)}
          alt="Historic palace hallway with arches."
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/90 to-matte/68" />
      </div>

      <div className="container-lux relative z-10">
        <div className="hairline mb-14" />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow mb-5">The Final Fitting</p>
            <h2 className="max-w-5xl font-serif text-6xl leading-none text-balance sm:text-8xl lg:text-9xl">
              Modern Maharaja
            </h2>
          </div>
          <div className="max-w-xl space-y-6 lg:justify-self-end">
            <p className="text-lg leading-8 text-ivory/68">
              Ceremonial menswear, formal tailoring, and wedding wardrobes
              designed with the calm confidence of old-world royalty and the
              precision of a modern fashion house.
            </p>
            <MagneticButton href="/appointment" variant="light">
              Reserve Your Styling Experience
            </MagneticButton>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-ivory/10 py-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" prefetch={false} className="font-serif text-3xl">
              Jain Collections
            </Link>
            <p className="mt-4 text-sm leading-6 text-ivory/58">{brand.tagline}.</p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-champagne/75">
              Explore
            </p>
            <div className="space-y-3 text-sm text-ivory/62">
              {navItems.slice(0, 4).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  className="block transition hover:text-ivory"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-champagne/75">
              Atelier
            </p>
            <div className="space-y-3 text-sm text-ivory/62">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 text-champagne" />
                {brand.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-4 text-champagne" />
                {brand.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 text-champagne" />
                {brand.email}
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-champagne/75">
              Social
            </p>
            <Link
              href="/contact"
              prefetch={false}
              className="inline-flex items-center gap-2 text-sm text-ivory/62 transition hover:text-ivory"
            >
              <Instagram className="size-4 text-champagne" />
              {brand.instagram}
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-ivory/10 py-6 text-xs uppercase tracking-[0.16em] text-ivory/38 sm:flex-row sm:items-center sm:justify-between">
          <span>Jain Collections. All rights reserved.</span>
          <span>Menswear Atelier / Bridal Couture / Wedding Styling</span>
        </div>
      </div>
    </footer>
  );
}
