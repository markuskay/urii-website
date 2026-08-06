import Container from "@/components/ui/Container";

export default function PageHero({
  eyebrowWord,
  title,
  description,
}: {
  eyebrowWord: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="section-ink pt-48 pb-24 lg:pt-56 lg:pb-28 overflow-hidden relative">
      <div
        aria-hidden
        className="glow glow-drift absolute -top-24 -right-24 w-[420px] h-[420px] opacity-[0.14]"
        style={{ background: "var(--gold)" }}
      />
      <Container reveal className="relative max-w-3xl">
        <div className="badge mb-5" style={{ color: "var(--gold)" }}>
          <span className="badge-word" style={{ color: "var(--gold)" }}>
            {eyebrowWord}
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl lg:text-4xl leading-[1.25]">{title}</h1>
        {description && (
          <p className="mt-6 text-lg leading-relaxed" style={{ color: "rgba(255,253,248,0.82)" }}>
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
