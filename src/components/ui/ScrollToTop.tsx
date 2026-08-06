"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-7 right-7 z-40 w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 hover:border-[var(--gold)] hover:text-[var(--gold)] ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      style={{
        background: "var(--surface)",
        borderColor: "var(--border-strong)",
        color: "var(--ink)",
        backdropFilter: "blur(6px)",
      }}
    >
      <ChevronUp size={20} />
    </button>
  );
}
