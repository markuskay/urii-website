"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyField({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon?: typeof Copy;
}) {
  const [copied, setCopied] = useState(false);

  function fallbackCopy(text: string) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand("copy");
    } catch {
      // nothing more we can do
    }
    document.body.removeChild(textarea);
  }

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        fallbackCopy(value);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      fallbackCopy(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="w-full flex items-center gap-4 py-4 px-4 rounded-[12px] text-left transition-colors hover:bg-white/[0.03] group"
    >
      {Icon && (
        <span
          className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,194,71,0.08)" }}
        >
          <Icon size={16} style={{ color: "var(--gold)" }} />
        </span>
      )}
      <span className="flex-1 min-w-0">
        <span className="block text-xs uppercase tracking-wide" style={{ color: "var(--ink-faint)" }}>
          {label}
        </span>
        <span className="block text-[15px] font-medium mt-1 truncate" style={{ fontFamily: "var(--font-mono)" }}>
          {value}
        </span>
      </span>
      <span
        className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all"
        style={{
          background: copied ? "var(--gold)" : "var(--bg-alt)",
          border: `1px solid ${copied ? "var(--gold)" : "var(--border)"}`,
        }}
      >
        {copied ? (
          <Check size={15} style={{ color: "#1a1200" }} />
        ) : (
          <Copy size={14} className="opacity-60 group-hover:opacity-100" />
        )}
      </span>
    </button>
  );
}
