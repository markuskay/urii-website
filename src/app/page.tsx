import Hero from "@/components/home/Hero";
import MissionVision from "@/components/home/MissionVision";
import FocusAreas from "@/components/home/FocusAreas";
import FieldNotes from "@/components/home/FieldNotes";
import Approach from "@/components/home/Approach";
import CTABand from "@/components/home/CTABand";

export default function Home() {
  return (
    <main>
      <Hero />
      <MissionVision />
      <FocusAreas />
      <FieldNotes />
      <Approach />
      <CTABand />
    </main>
  );
}
