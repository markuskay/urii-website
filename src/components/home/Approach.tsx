import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";

const STEPS = [
  {
    step: "1",
    title: "Listen & partner",
    body: "We enter a community by invitation, and spend time learning the language, needs, and priorities directly from the people who live there.",
  },
  {
    step: "2",
    title: "Build together",
    body: "Working alongside community members, we co-develop a writing system, a dictionary, and locally owned programs, never imposed from outside.",
  },
  {
    step: "3",
    title: "Hand over ownership",
    body: "Tools, training, and leadership pass to the community, so the work continues and grows long after our involvement.",
  },
];

export default function Approach() {
  return (
    <section className="section section-paper">
      <Container reveal>
        <Badge word="How We Work" />
        <h2 className="text-3xl md:text-4xl max-w-2xl mb-14">
          Community-led, from the first conversation.
        </h2>

        <div className="grid md:grid-cols-3 gap-x-8 gap-y-12">
          {STEPS.map((s, i) => (
            <div key={s.step} className="relative pl-2">
              <p
                className="text-5xl font-light"
                style={{ fontFamily: "var(--font-display)", color: "var(--border-strong)" }}
              >
                {s.step}
              </p>
              <h3 className="mt-3 text-xl">{s.title}</h3>
              <p className="mt-3 text-[var(--ink-soft)] leading-relaxed">{s.body}</p>
              {i < STEPS.length - 1 && (
                <div
                  className="hidden md:block absolute top-6 -right-4 w-8 h-px"
                  style={{ background: "var(--border-strong)" }}
                />
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
