"use client";

import { useState } from "react";
import { Building2, Hash, Globe2, User } from "lucide-react";
import CopyField from "@/components/ui/CopyField";

const ACCOUNTS = {
  NGN: { label: "Naira", number: "3002515546" },
  USD: { label: "Dollar", number: "3002515618" },
};

export default function BankCard() {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");

  return (
    <div
      className="rounded-[20px] overflow-hidden"
      style={{ background: "var(--surface)", border: "1px solid var(--border-strong)", boxShadow: "0 30px 60px rgba(0,0,0,0.35)" }}
    >
      {/* Visual card header */}
      <div
        className="relative p-7 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #16274a 0%, #0d1730 100%)" }}
      >
        <div
          aria-hidden
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20"
          style={{ background: "var(--gold)", filter: "blur(30px)" }}
        />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,253,248,0.6)" }}>
              Bank Transfer
            </p>
            <p className="mt-1 text-lg font-semibold text-white" style={{ fontFamily: "var(--font-display)" }}>
              GTBank
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full p-1" style={{ background: "rgba(255,255,255,0.08)" }}>
            {(["NGN", "USD"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className="px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap"
                style={{
                  background: currency === c ? "var(--gold)" : "transparent",
                  color: currency === c ? "#1a1200" : "rgba(255,253,248,0.7)",
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <p
          className="relative mt-8 text-2xl sm:text-3xl tracking-[0.08em] text-white"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {ACCOUNTS[currency].number}
        </p>
        <p className="relative mt-2 text-sm" style={{ color: "rgba(255,253,248,0.65)" }}>
          {ACCOUNTS[currency].label} account &middot; Ubandawaki Redemptive Intervention Initiative
        </p>
      </div>

      {/* Copyable field list */}
      <div className="p-3">
        <CopyField
          icon={User}
          label="Account name"
          value="Ubandawaki Redemptive Intervention Initiative"
        />
        <CopyField icon={Building2} label="Bank" value="GTBank" />
        <CopyField
          icon={Hash}
          label={`${ACCOUNTS[currency].label} account number`}
          value={ACCOUNTS[currency].number}
        />
        <CopyField icon={Globe2} label="SWIFT code" value="GTBINGLA" />
      </div>

      <div className="px-6 pt-2 pb-6">
        <p className="text-sm text-[var(--ink-soft)] leading-relaxed break-words">
          Prefer to talk it through first, or need a receipt for your records? Reach us at{" "}
          <a href="mailto:uriiubandawaki@gmail.com" className="underline" style={{ color: "var(--gold)" }}>
            uriiubandawaki@gmail.com
          </a>{" "}
          and we&apos;ll follow up directly.
        </p>
      </div>
    </div>
  );
}
