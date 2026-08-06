import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Target, HandHeart, Users, ShieldCheck, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import PageHero from "@/components/shared/PageHero";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Ubandawaki Redemptive Intervention Initiative (URII) is a faith-based organization building resilient communities through indigenous language development in Niger State, Nigeria.",
};

const VALUES = [
  {
    icon: Users,
    title: "Community-led",
    body: "Every programme is designed with the people it serves, not delivered to them from outside.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    body: "We steward every gift, hour, and partnership with transparency and accountability.",
  },
  {
    icon: HandHeart,
    title: "Compassion",
    body: "We see the whole person: physical, educational, financial, and spiritual well-being together.",
  },
  {
    icon: Sparkles,
    title: "Faith-grounded",
    body: "Our work flows from a conviction that every community and every language carries inherent worth.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrowWord="About URII"
        title="Language is where transformation begins."
        description="URII, short for Ubandawaki Redemptive Intervention Initiative, is a faith-based organization working alongside communities in Niger State to preserve their linguistic heritage and turn that work into lasting, tangible change."
      />

      <section className="section section-paper">
        <Container reveal className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="index-card overflow-hidden aspect-[4/3] order-2 lg:order-1 photo-graded">
            <Image
              src="/images/hero-community.jpg"
              alt="Community members in a discussion circle"
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <Badge word="Why We Exist" />
            <h2 className="text-3xl md:text-4xl leading-snug">
              A language without a written form is a community without a record.
            </h2>
            <p className="mt-6 text-[var(--ink-soft)] leading-relaxed">
              Across Nigeria and beyond, countless indigenous languages have never been written
              down. Without a script, Scripture, education, and local knowledge cannot
              take root in the language people actually think and pray in. URII partners
              directly with these communities to build orthographies and dictionaries, and to
              carry that foundation into education, livelihoods, and health.
            </p>
            <p className="mt-4 text-[var(--ink-soft)] leading-relaxed">
              We believe preserving a language is not the end goal. It&apos;s the starting
              point for a community to educate its children, build its own economy, and care
              for its own wellbeing, on its own terms.
            </p>
          </div>
        </Container>
      </section>

      <section className="section section-deep">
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
                and build sustainable livelihoods through locally owned, community-led
                initiatives.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section section-paper">
        <Container reveal>
          <Badge word="What We Value" />
          <h2 className="text-3xl md:text-4xl max-w-xl mb-14">The convictions behind the work.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="index-card p-8">
                <v.icon size={24} style={{ color: "var(--clay)" }} />
                <h3 className="mt-5 text-lg">{v.title}</h3>
                <p className="mt-3 text-sm text-[var(--ink-soft)] leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-deep">
        <Container reveal>
          <Badge word="Our Team" />
          <h2 className="text-3xl md:text-4xl max-w-xl mb-14">The people carrying this work.</h2>
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8">
            <div className="index-card overflow-hidden">
              <div className="relative aspect-[4/5] photo-graded">
                <Image
                  src="/images/photos/team-headshot.jpg"
                  alt="A member of the URII team"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="index-card overflow-hidden">
              <div className="relative aspect-[4/5] sm:aspect-[16/10] photo-graded">
                <Image
                  src="/images/photos/speaker.jpg"
                  alt="A URII team member addressing a community gathering"
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="p-6 text-[var(--ink-soft)] leading-relaxed">
                Our team works directly out of Niger State, spending time in each community
                long before, during, and after any language work begins.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-ink py-20">
        <Container reveal className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl">Want to know more about our story?</h2>
            <p className="mt-4 text-white/75 leading-relaxed">
              We would love to tell you more about where we work and how it started.
            </p>
          </div>
          <Button href="/contact">Get in Touch</Button>
        </Container>
      </section>
    </main>
  );
}
