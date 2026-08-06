import type { Metadata } from "next";
import { Users2, Building2, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import PageHero from "@/components/shared/PageHero";
import Button from "@/components/ui/Button";
import BankCard from "@/components/ui/BankCard";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Donate, volunteer, or partner with URII to help build resilient communities.",
};

export default function GetInvolvedPage() {
  return (
    <main>
      <PageHero
        eyebrowWord="Get Involved"
        title="There is a place for you in this work."
        description="Whether through giving, time, or partnership, every contribution helps a community write its own language, and its own future."
      />

      <section id="donate" className="section section-paper scroll-mt-24">
        <Container reveal className="grid lg:grid-cols-[1fr_1fr] gap-16 items-start">
          <div>
            <Badge word="Donate" />
            <h2 className="text-3xl md:text-4xl leading-snug">
              Give toward a language, a dictionary, a future.
            </h2>
            <p className="mt-6 text-[var(--ink-soft)] leading-relaxed">
              Every gift goes directly toward orthography and dictionary development, education,
              livelihoods, and health programmes in the communities we serve. You can give by
              direct bank transfer using the details below, in naira or dollars. Tap any line to
              copy it.
            </p>

            <div className="mt-8">
              <p className="badge !py-1.5 !px-3 !text-[11px] mb-3">
                <span className="badge-word">Where it goes</span>
              </p>
              <ul className="space-y-3">
                {[
                  "Orthography and dictionary development",
                  "Literacy classes and school materials",
                  "Livelihood and skills training",
                  "Health, water, and pastoral support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={18} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                    <span className="text-[var(--ink-soft)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <BankCard />
        </Container>
      </section>

      <section id="volunteer" className="section section-deep scroll-mt-24">
        <Container reveal className="grid lg:grid-cols-[1fr_1fr] gap-16 items-center">
          <div className="index-card p-10 order-2 lg:order-1">
            <Users2 size={28} style={{ color: "var(--primary)" }} />
            <p className="badge !py-1.5 !px-3 !text-[11px] mt-6 mb-4">
              <span className="badge-word">Ways to serve</span>
            </p>
            <ul className="space-y-4">
              {[
                "Linguistics, translation, or education expertise",
                "Teaching and literacy support",
                "Health, counselling, or pastoral care",
                "Communications, design, or fundraising",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={18} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                  <span className="text-[var(--ink-soft)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <Badge word="Volunteer" />
            <h2 className="text-3xl md:text-4xl leading-snug">Bring your skills to the field.</h2>
            <p className="mt-6 text-[var(--ink-soft)] leading-relaxed">
              We welcome volunteers with backgrounds in linguistics, education, health, and
              community development, both short-term and long-term. Tell us about yourself and
              we&apos;ll follow up about current openings.
            </p>
            <div className="mt-8">
              <Button href="/contact">Apply to Volunteer</Button>
            </div>
          </div>
        </Container>
      </section>

      <section id="partner" className="section section-paper scroll-mt-24">
        <Container reveal className="grid lg:grid-cols-[1fr_1fr] gap-16 items-center">
          <div>
            <Badge word="Partner" />
            <h2 className="text-3xl md:text-4xl leading-snug">
              For churches, schools, and organizations.
            </h2>
            <p className="mt-6 text-[var(--ink-soft)] leading-relaxed">
              We partner with churches, mission agencies, schools, and other organizations that
              share our commitment to community-led, language-rooted development. If your
              organization is interested in a formal partnership, we&apos;d love to talk.
            </p>
            <div className="mt-8">
              <Button href="/contact">Start a Conversation</Button>
            </div>
          </div>
          <div className="index-card p-10">
            <Building2 size={28} style={{ color: "var(--clay)" }} />
            <p className="badge !py-1.5 !px-3 !text-[11px] mt-6 mb-4">
              <span className="badge-word">Partnership types</span>
            </p>
            <ul className="space-y-4">
              {[
                "Programme co-funding and sponsorship",
                "Technical and academic collaboration",
                "In-kind resources and materials",
                "Church and ministry partnership",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={18} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                  <span className="text-[var(--ink-soft)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </main>
  );
}
