import Image from "next/image";
import { ChevronDown, BookOpen } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CountUp from "@/components/ui/CountUp";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden section-paper">
      <div
        aria-hidden
        className="glow glow-drift absolute top-20 -left-32 w-[420px] h-[420px] opacity-[0.10]"
        style={{ background: "var(--primary)" }}
      />
      <div
        aria-hidden
        className="glow glow-drift absolute bottom-0 right-0 w-[360px] h-[360px] opacity-[0.10]"
        style={{ background: "var(--gold)" }}
      />

      <Container className="relative grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
        <div>
          <div className="badge fade-up" style={{ color: "var(--gold)" }}>
            <span className="badge-word" style={{ color: "var(--gold)" }}>
              URII
            </span>
          </div>

          <h1
            className="fade-up mt-5 text-3xl sm:text-4xl md:text-5xl leading-[1.2] max-w-xl"
            style={{ fontWeight: 700, animationDelay: "0.1s" }}
          >
            Every language deserves <span style={{ color: "var(--gold)" }}>a written word.</span>
          </h1>

          <p
            className="fade-up mt-6 text-lg leading-relaxed max-w-lg"
            style={{ color: "var(--ink-soft)", animationDelay: "0.2s" }}
          >
            Ubandawaki Redemptive Intervention Initiative partners with communities in Niger
            State, Nigeria, to build orthographies and dictionaries for languages that have never
            been written down, then carries that work into education, livelihoods, and health.
          </p>

          <div className="fade-up mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.3s" }}>
            <Button href="/get-involved#donate">Support Our Work</Button>
            <Button href="/our-work" variant="secondary">
              See Our Work
            </Button>
          </div>

          <div
            className="fade-up mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t pt-7 max-w-lg"
            style={{ borderColor: "var(--border)", animationDelay: "0.4s" }}
          >
            <div>
              <p className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                Niger State
              </p>
              <p className="text-sm mt-1" style={{ color: "var(--ink-faint)" }}>
                Rijau LGA, Nigeria
              </p>
            </div>
            <div className="w-px h-10" style={{ background: "var(--border-strong)" }} />
            <div>
              <p className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                <CountUp to={4} />
              </p>
              <p className="text-sm mt-1" style={{ color: "var(--ink-faint)" }}>
                Areas of focus
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="index-card overflow-hidden aspect-[4/5] photo-graded">
            <Image
              src="/images/hero-community.jpg"
              alt="A URII team member in conversation with a community under a tree at sunset"
              width={800}
              height={1000}
              priority
              className="w-full h-full object-cover"
            />
          </div>
          <div className="index-card float absolute -left-6 bottom-8 hidden sm:flex items-center gap-4 px-6 py-5">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "rgba(255,194,71,0.12)" }}
            >
              <BookOpen size={19} style={{ color: "var(--gold)" }} />
            </div>
            <div>
              <p className="text-base font-semibold leading-none" style={{ fontFamily: "var(--font-display)" }}>
                Orthographies &amp; Dictionaries
              </p>
              <p className="text-sm mt-1.5" style={{ color: "var(--ink-faint)" }}>
                Built with, not for, communities
              </p>
            </div>
          </div>
        </div>
      </Container>

      <a
        href="#mission"
        aria-label="Scroll to learn more"
        className="relative hidden sm:flex items-center justify-center mx-auto mt-16 w-10 h-10 rounded-full border transition-colors"
        style={{ borderColor: "var(--border-strong)", color: "var(--ink-faint)", animation: "float 2.6s ease-in-out infinite" }}
      >
        <ChevronDown size={18} />
      </a>
    </section>
  );
}
