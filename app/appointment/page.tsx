import type { Metadata } from "next";
import { AppointmentForm } from "@/components/pages/appointment-form";
import { PageHero } from "@/components/pages/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/data/site";

export const metadata: Metadata = {
  title: "Appointment Booking",
  description: "Reserve a private Jain Collections styling appointment."
};

export default function AppointmentPage() {
  return (
    <main>
      <PageHero
        eyebrow="Private Fittings"
        title="Reserve Your Styling Experience."
        intro="Begin with the wedding calendar, the emotional tone, and the silhouettes that should carry the room. The clothes follow with precision."
        image={images.palaceHall}
      />

      <section className="bg-matte py-24 text-ivory sm:py-32">
        <div className="container-lux grid gap-10 lg:grid-cols-[0.58fr_0.92fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-28">
            <p className="eyebrow mb-5">The Process</p>
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
              Fittings paced for calm decisions.
            </h2>
            <div className="mt-8 space-y-5 text-sm leading-7 text-ivory/58">
              <p>1. Mood and event mapping across every ceremony.</p>
              <p>2. Silhouette, color, and fabric direction for each look.</p>
              <p>3. Measurement, alteration rhythm, final styling, and delivery.</p>
            </div>
          </Reveal>
          <Reveal>
            <AppointmentForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
