import Link from "next/link";
import Image from "next/image";
import { Languages, GraduationCap, HandCoins, HeartPulse, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";

const AREAS = [
  {
    icon: Languages,
    title: "Language & Literacy",
    body: "Developing orthographies and dictionaries for unwritten languages, alongside the people who speak them.",
    photo: "/images/photos/workshop.jpg",
    alt: "A language documentation workshop in session",
  },
  {
    icon: GraduationCap,
    title: "Education",
    body: "Building access to quality schooling and learning materials rooted in each community's own language.",
    photo: "/images/photos/schoolchildren.jpg",
    alt: "Schoolchildren at a URII-supported school",
  },
  {
    icon: HandCoins,
    title: "Livelihoods",
    body: "Equipping families with the skills and resources to build sustainable income for the long term.",
    photo: "/images/photos/group-outdoor.jpg",
    alt: "URII field team and community partners",
  },
  {
    icon: HeartPulse,
    title: "Health & Wellbeing",
    body: "Caring for physical and mental well-being so this work reaches the whole person, not just the page.",
    photo: "/images/photos/speaker.jpg",
    alt: "A URII team member addressing a community gathering",
  },
];

export default function FocusAreas() {
  return (
    <section className="section section-paper">
      <Container reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <Badge word="Our Work" />
            <h2 className="text-3xl md:text-4xl max-w-xl leading-snug">Four areas, one purpose.</h2>
          </div>
          <Link
            href="/our-work"
            className="hidden md:inline-flex items-center gap-2 font-medium"
            style={{ color: "var(--primary)" }}
          >
            Read the full programme <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AREAS.map((area) => (
            <Link
              href="/our-work"
              key={area.title}
              className="group index-card overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden photo-graded">
                <Image
                  src={area.photo}
                  alt={area.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <area.icon size={20} style={{ color: "var(--clay)" }} />
                <h3 className="mt-3 text-lg">{area.title}</h3>
                <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed">{area.body}</p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/our-work"
          className="md:hidden mt-8 inline-flex items-center gap-2 font-medium"
          style={{ color: "var(--primary)" }}
        >
          Read the full programme <ArrowUpRight size={18} />
        </Link>
      </Container>
    </section>
  );
}
