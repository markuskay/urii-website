import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Handshake } from "lucide-react";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import PageHero from "@/components/shared/PageHero";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Communities",
  description: "The communities URII partners with, and what genuine partnership looks like.",
};

const PRINCIPLES = [
  {
    title: "Invited, not imposed",
    body: "We begin work only where a community has invited us in, and local leaders and elders shape every decision from day one.",
  },
  {
    title: "Ownership stays local",
    body: "Every orthography, dictionary, and programme is owned and stewarded by the community itself, not by URII.",
  },
  {
    title: "Long-term presence",
    body: "Language and trust take years to build. We commit to communities for the length of the work, not a single project cycle.",
  },
];

export default function CommunitiesPage() {
  return (
    <main>
      <PageHero
        eyebrowWord="Communities"
        title="Rooted in Niger State, and growing."
        description="URII currently partners with communities across Rijau LGA, Niger State, Nigeria, with new partnerships forming as communities reach out to us."
      />

      <section className="section section-paper">
        <Container reveal className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge word="Partnership" />
            <h2 className="text-3xl md:text-4xl leading-snug">
              What a genuine partnership looks like.
            </h2>
            <p className="mt-6 text-[var(--ink-soft)] leading-relaxed">
              We don&apos;t arrive with a finished plan. Every partnership starts with listening,
              and every tool we help build, an alphabet, a dictionary, a school programme,
              belongs to the community long after our part is done.
            </p>
            <div className="mt-8 space-y-6">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <Handshake size={22} className="mt-1 shrink-0" style={{ color: "var(--clay)" }} />
                  <div>
                    <h3 className="text-lg" style={{ fontFamily: "var(--font-display)" }}>
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-[var(--ink-soft)] leading-relaxed">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="index-card overflow-hidden aspect-[4/5] photo-graded">
            <Image
              src="/images/photos/group-outdoor.jpg"
              alt="URII field team and community partners in Niger State"
              width={900}
              height={1125}
              className="w-full h-full object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="section section-deep">
        <Container reveal>
          <Badge word="Current Presence" />
          <div className="index-card p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
            <div className="flex items-start gap-4">
              <MapPin size={30} style={{ color: "var(--clay)" }} className="shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl">Rijau LGA, Niger State</h3>
                <p className="mt-2 text-[var(--ink-soft)] leading-relaxed max-w-md">
                  80 Km Kontagora-Rijau Road, Warari. Our base of operations, and home to
                  the communities we currently serve or are in early partnership discussions
                  with.
                </p>
              </div>
            </div>
            <Button href="/contact" withArrow={false}>
              Invite Us to Your Community
            </Button>
          </div>
        </Container>
      </section>

      <section className="section section-paper">
        <Container reveal>
          <Badge word="On The Ground" />
          <h2 className="text-3xl md:text-4xl max-w-xl mb-14">Faces from our partner communities.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="index-card overflow-hidden">
              <div className="relative aspect-[4/3] photo-graded">
                <Image
                  src="/images/photos/workshop.jpg"
                  alt="A language committee workshop with community elders and leaders"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="p-6 text-sm text-[var(--ink-soft)] leading-relaxed">
                Community elders and language committee members working through a session
                together.
              </p>
            </div>
            <div className="index-card overflow-hidden">
              <div className="relative aspect-[4/3] photo-graded">
                <Image
                  src="/images/photos/schoolchildren.jpg"
                  alt="Schoolchildren at a URII-supported school"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="p-6 text-sm text-[var(--ink-soft)] leading-relaxed">
                Pupils at one of the schools URII supports in the area.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
