import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import PageHero from "@/components/shared/PageHero";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with URII, whether to give, volunteer, partner, or ask a question.",
};

const DETAILS = [
  {
    icon: MapPin,
    label: "Location",
    value: "80 Km Kontagora-Rijau Road, Warari, Rijau LGA, Niger State",
  },
  {
    icon: Mail,
    label: "Email",
    value: "uriiubandawaki@gmail.com",
    href: "mailto:uriiubandawaki@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "0813 127 1907",
    href: "tel:+2348131271907",
  },
  {
    icon: Clock,
    label: "Response time",
    value: "We usually reply within 2 to 3 business days",
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrowWord="Contact"
        title="Let&apos;s start a conversation."
        description="Have a question, want to give, volunteer, or invite us to your community? We would love to hear from you."
      />

      <section className="section section-paper">
        <Container reveal className="grid lg:grid-cols-[1fr_1.2fr] gap-16">
          <div>
            <Badge word="Reach Us" />
            <div className="space-y-7">
              {DETAILS.map((d) => (
                <div key={d.label} className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "var(--surface)" }}
                  >
                    <d.icon size={18} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--ink-soft)]">{d.label}</p>
                    {d.href ? (
                      <a href={d.href} className="text-lg font-medium hover:underline" style={{ color: "var(--ink)" }}>
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-lg font-medium">{d.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </Container>
      </section>
    </main>
  );
}
