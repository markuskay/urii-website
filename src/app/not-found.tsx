import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="section-paper min-h-[80vh] flex items-center pt-24">
      <Container className="text-center max-w-lg mx-auto">
        <div className="badge justify-center">
          <span className="badge-word">404</span>
          <span className="badge-phonetic">not found</span>
        </div>
        <h1 className="mt-6 text-3xl md:text-4xl leading-snug">This entry doesn&apos;t exist yet.</h1>
        <p className="mt-5 text-[var(--ink-soft)] leading-relaxed">
          The page you&apos;re looking for may have moved. Let&apos;s get you back to solid ground.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/">Back to Home</Button>
        </div>
      </Container>
    </main>
  );
}
