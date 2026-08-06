import type { Metadata } from "next";
import { Languages, GraduationCap, HandCoins, HeartPulse, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHero from "@/components/shared/PageHero";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "URII's programmes span language and literacy, education, livelihoods, and health and wellbeing.",
};

const PROGRAMMES = [
  {
    no: "01",
    icon: Languages,
    title: "Language & Literacy",
    phonetic: "the foundation",
    body: "We work directly with community elders and speakers to design orthographies, alphabets, and dictionaries for languages that have never had a written form.",
    points: [
      "Orthography and alphabet development",
      "Community dictionary compilation",
      "Adult and child literacy classes",
      "Training local language committees",
    ],
  },
  {
    no: "02",
    icon: GraduationCap,
    title: "Education",
    phonetic: "building on it",
    body: "Once a language can be read and written, we help communities build schooling and learning materials rooted in that language and culture.",
    points: [
      "Mother-tongue-based learning materials",
      "Scholarship and school-supply support",
      "Teacher training and mentorship",
      "Early-childhood literacy programmes",
    ],
  },
  {
    no: "03",
    icon: HandCoins,
    title: "Livelihoods",
    phonetic: "economic resilience",
    body: "We equip families with practical skills and access to resources so language and education work translates into real household income.",
    points: [
      "Vocational skills training",
      "Savings and micro-enterprise groups",
      "Agricultural and trade support",
      "Access to local markets",
    ],
  },
  {
    no: "04",
    icon: HeartPulse,
    title: "Health & Wellbeing",
    phonetic: "the whole person",
    body: "Physical and mental well-being are part of every partnership, so communities can fully take part in and benefit from the work.",
    points: [
      "Basic health education and referrals",
      "Mental-health and trauma-informed support",
      "Clean water and sanitation initiatives",
      "Pastoral care and counselling",
    ],
  },
];

export default function OurWorkPage() {
  return (
    <main>
      <PageHero
        eyebrowWord="Our Work"
        title="From spoken word to sustainable change."
        description="Four connected areas of work, each building on the one before it, all led by the communities we serve."
      />

      {PROGRAMMES.map((p, i) => (
        <section key={p.no} className={`section ${i % 2 === 0 ? "section-paper" : "section-deep"}`}>
          <Container reveal>
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
              <div>
                <div className="badge">
                  <span className="font-mono opacity-60 mr-1">{p.no}</span>
                  <span className="badge-word">{p.title}</span>
                </div>
                <p.icon size={34} style={{ color: "var(--clay)" }} className="mt-4 mb-4" />
                <h2 className="text-3xl md:text-4xl leading-snug">{p.title}</h2>
                <p className="mt-6 text-[var(--ink-soft)] leading-relaxed max-w-md">{p.body}</p>
              </div>

              <div className="index-card p-10">
                <p className="badge !py-1.5 !px-3 !text-[11px] mb-6">
                  <span className="badge-word">What this includes</span>
                </p>
                <ul className="space-y-4">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <Check size={18} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                      <span className="text-[var(--ink-soft)]">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section className="section-ink py-20">
        <Container reveal className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl">See where this work is happening.</h2>
            <p className="mt-4 text-white/75 leading-relaxed">
              Meet the communities we currently partner with.
            </p>
          </div>
          <Button href="/communities">Our Communities</Button>
        </Container>
      </section>
    </main>
  );
}
