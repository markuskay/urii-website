import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Facebook, Instagram, Youtube } from "lucide-react";
import Container from "@/components/ui/Container";

const LINK_COLUMNS = [
  {
    heading: "Organization",
    links: [
      { label: "About URII", href: "/about" },
      { label: "Our Work", href: "/our-work" },
      { label: "Communities", href: "/communities" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Get Involved",
    links: [
      { label: "Donate", href: "/get-involved#donate" },
      { label: "Volunteer", href: "/get-involved#volunteer" },
      { label: "Partner With Us", href: "/get-involved#partner" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="section-ink pt-20 pb-10">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] pb-14 border-b border-white/15">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo-mark.png" alt="URII" width={38} height={38} />
              <span className="text-xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                URII
              </span>
            </Link>
            <p className="mt-5 text-[15px] leading-relaxed text-white/70">
              Ubandawaki Redemptive Intervention Initiative. Partnering with communities to
              build written language and turn that work into real gains in education,
              livelihoods, health, and faith.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Follow URII on social media"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {LINK_COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="badge !py-1.5 !px-3 !text-[11px]" style={{ color: "var(--gold)" }}>
                <span className="badge-word" style={{ color: "var(--gold)" }}>
                  {col.heading}
                </span>
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[15px] text-white/75 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="badge !py-1.5 !px-3 !text-[11px]" style={{ color: "var(--gold)" }}>
              <span className="badge-word" style={{ color: "var(--gold)" }}>
                Reach Us
              </span>
            </p>
            <ul className="mt-4 space-y-4 text-[15px] text-white/75">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                <span>80 Km Kontagora-Rijau Road, Warari, Rijau LGA, Niger State</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                <a href="mailto:uriiubandawaki@gmail.com" className="hover:text-white transition-colors">
                  uriiubandawaki@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                <a href="tel:+2348131271907" className="hover:text-white transition-colors">
                  0813 127 1907
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} Ubandawaki Redemptive Intervention Initiative. All rights reserved.</p>
          <p className="font-mono tracking-wide">ubandawaki.org</p>
        </div>
      </Container>
    </footer>
  );
}
