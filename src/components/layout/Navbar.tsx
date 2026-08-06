"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Communities", href: "/communities" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0a0f1c] border-b ${
        scrolled ? "backdrop-blur-md border-white/10 shadow-lg shadow-black/20" : "border-white/5"
      }`}
    >
      <nav className="container flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
          <Image src="/images/logo-mark.png" alt="URII" width={48} height={48} priority />
          <span
            className="text-xl font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-display)", color: "var(--white)" }}
          >
            URII
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="nav-link text-[15px] font-semibold transition-colors hover:text-[var(--gold)]"
                style={{ color: "var(--ink)" }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Link href="/get-involved" className="btn btn-primary !py-3 !px-6 text-[14px]">
            Donate
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/20 text-white"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-[#0a0f1c] border-t border-white/10">
          <ul className="container flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-white/10">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-lg font-semibold text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <Link href="/get-involved" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Donate
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
