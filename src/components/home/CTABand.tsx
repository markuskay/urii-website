import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function CTABand() {
  return (
    <section className="section-ink py-20 overflow-hidden">
      <div
        aria-hidden
        className="glow glow-drift absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.12]"
        style={{ background: "var(--gold)" }}
      />
      <Container reveal className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-xl text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl">Help write the next chapter.</h2>
          <p className="mt-4 text-white/75 leading-relaxed">
            Every gift and every hour helps a community turn its spoken language into a written
            one, and its written word into education, income, and health.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 justify-center">
          <Button href="/get-involved#donate">Donate Now</Button>
          <Button href="/get-involved#volunteer" variant="ghost">
            Get Involved
          </Button>
        </div>
      </Container>
    </section>
  );
}
