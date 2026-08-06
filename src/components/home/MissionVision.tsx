import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import { Compass, Target } from "lucide-react";

export default function MissionVision() {
  return (
    <section id="mission" className="section section-deep overflow-hidden scroll-mt-20">
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, var(--gold) 50%, transparent)",
          opacity: 0.4,
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full"
        style={{ background: "var(--gold)", boxShadow: "0 0 16px 4px rgba(255,194,71,0.5)" }}
      />
      <div
        aria-hidden
        className="glow glow-drift absolute top-10 left-[-120px] w-[380px] h-[380px] opacity-[0.10]"
        style={{ background: "var(--primary)" }}
      />
      <Container reveal>
        <Badge word="Purpose" />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="index-card p-10">
            <Compass size={26} style={{ color: "var(--clay)" }} />
            <h3 className="mt-6 text-2xl">Our Vision</h3>
            <p className="mt-4 text-[var(--ink-soft)] leading-relaxed">
              To build resilient communities that are educated, self-reliant, spiritually
              grounded, and equipped to drive sustainable development for future generations.
            </p>
          </div>
          <div className="index-card p-10">
            <Target size={26} style={{ color: "var(--primary)" }} />
            <h3 className="mt-6 text-2xl">Our Mission</h3>
            <p className="mt-4 text-[var(--ink-soft)] leading-relaxed">
              To equip communities with the knowledge, resources, and opportunities needed to
              overcome poverty, preserve their linguistic heritage, access quality education,
              and build sustainable livelihoods through locally owned, community-led initiatives.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
