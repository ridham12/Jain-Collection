import { AiStylistQuiz } from "@/components/home/ai-stylist-quiz";
import { AppointmentExperience } from "@/components/home/appointment-experience";
import { CinematicLoader } from "@/components/home/cinematic-loader";
import { CollectionGrid } from "@/components/home/collection-grid";
import { Craftsmanship } from "@/components/home/craftsmanship";
import { GroomExperience } from "@/components/home/groom-experience";
import { Hero } from "@/components/home/hero";
import { HorizontalLookbook } from "@/components/home/horizontal-lookbook";

export default function Home() {
  return (
    <main>
      <CinematicLoader />
      <Hero />
      <HorizontalLookbook />
      <GroomExperience />
      <CollectionGrid />
      <AiStylistQuiz />
      <Craftsmanship />
      <AppointmentExperience />
    </main>
  );
}
