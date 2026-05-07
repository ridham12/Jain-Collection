import { CalendarDays, Gem, Sparkles } from "lucide-react";
import { images } from "@/data/site";
import { ImageFrame } from "@/components/ui/image-frame";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";

const appointmentSteps = [
  { number: "01", label: "Mood direction", Icon: Sparkles },
  { number: "02", label: "Silhouette edit", Icon: Gem },
  { number: "03", label: "Fitting calendar", Icon: CalendarDays }
];

export function AppointmentExperience() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 text-matte sm:py-32">
      <div className="container-lux">
        <Reveal className="grid gap-10 lg:grid-cols-[0.92fr_0.78fr] lg:items-center">
          <div className="order-2 lg:order-1">
            <p className="eyebrow mb-5 !text-bronze">Appointment Experience</p>
            <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl lg:text-8xl">
              Reserve Your Styling Experience.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-matte/64">
              A private session for the groom, family, and wedding calendar. We
              map every event, silhouette, color code, and accessory so the wardrobe
              feels designed as one story.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {appointmentSteps.map(({ number, label, Icon }) => (
                <div key={label} className="border border-matte/10 bg-matte/[0.035] p-5">
                  <Icon className="mb-6 size-5 text-bronze" />
                  <p className="text-xs uppercase tracking-[0.18em] text-matte/42">
                    {number}
                  </p>
                  <p className="mt-2 font-serif text-2xl">{label}</p>
                </div>
              ))}
            </div>

            <MagneticButton href="/appointment" className="mt-10" variant="dark">
              Begin The Appointment
            </MagneticButton>
          </div>

          <div className="order-1 lg:order-2">
            <ImageFrame
              src={images.palaceNight}
              alt="Indian palace facade at night."
              className="aspect-[4/5] shadow-bronze-glow"
              sizes="(min-width: 1024px) 40vw, 92vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
