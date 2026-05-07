import type { Metadata } from "next";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/pages/page-hero";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { brand, images } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Jain Collections for private fittings and wedding styling."
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Begin the conversation quietly."
        intro="For wedding wardrobes, private fittings, family styling, and editorial menswear commissions, reach the atelier directly."
        image={images.palaceNight}
      />

      <section className="bg-ivory py-24 text-matte sm:py-32">
        <div className="container-lux grid gap-10 lg:grid-cols-[0.74fr_0.54fr] lg:items-start">
          <Reveal>
            <p className="eyebrow mb-5 !text-bronze">Atelier Coordinates</p>
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
              Private appointments, ceremony wardrobes, and final fittings.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { label: "Visit", value: brand.address, Icon: MapPin },
                { label: "Call", value: brand.phone, Icon: Phone },
                { label: "Email", value: brand.email, Icon: Mail },
                { label: "Instagram", value: brand.instagram, Icon: Instagram }
              ].map(({ label, value, Icon }) => (
                <div key={label} className="border border-matte/10 bg-matte/[0.035] p-5">
                  <Icon className="mb-8 size-5 text-bronze" />
                  <p className="text-xs uppercase tracking-[0.18em] text-matte/42">{label}</p>
                  <p className="mt-3 text-sm leading-7 text-matte/68">{value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="border border-matte/10 bg-matte p-6 text-ivory shadow-bronze-glow sm:p-8">
            <p className="eyebrow mb-5">Concierge Note</p>
            <h3 className="font-serif text-4xl leading-tight text-balance sm:text-5xl">
              The most precise fitting starts before measurements.
            </h3>
            <p className="mt-5 text-sm leading-7 text-ivory/62">
              Share the venue, event list, time of day, family palette, and how bold
              the groom wants to feel. The styling direction becomes clearer before
              the first garment is selected.
            </p>
            <MagneticButton href="/appointment" className="mt-8" variant="light">
              Reserve Your Styling Experience
            </MagneticButton>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
