"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

// Get a free access key at https://web3forms.com (just enter an email, no
// account needed) and paste it below. Until then, this form will show an
// error when submitted, since there is nowhere for it to deliver mail yet.
const WEB3FORMS_ACCESS_KEY = "008f4815-c4f6-408e-9af0-f2540174ea0d";

const TOPICS = [
  "General inquiry",
  "I want to donate",
  "I want to volunteer",
  "Partnership inquiry",
  "Invite URII to my community",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [messageLength, setMessageLength] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("topic", topic);
    formData.append("subject", `URII website: ${topic}`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      if (result.success) {
        setStatus("success");
        form.reset();
        setMessageLength(0);
        setTopic(TOPICS[0]);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-[20px] p-10 sm:p-14 flex flex-col items-center text-center"
        style={{
          background: "linear-gradient(160deg, var(--surface), var(--bg-alt))",
          border: "1px solid var(--border-strong)",
        }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,194,71,0.12)" }}
        >
          <CheckCircle2 size={30} style={{ color: "var(--gold)" }} />
        </div>
        <h3 className="mt-6 text-2xl" style={{ fontFamily: "var(--font-display)" }}>
          Message received.
        </h3>
        <p className="mt-3 text-[var(--ink-soft)] leading-relaxed max-w-sm">
          Thank you for reaching out. Our team will get back to you as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-7 text-sm font-medium underline underline-offset-4"
          style={{ color: "var(--gold)" }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[20px] p-6 sm:p-10 space-y-6"
      style={{
        background: "linear-gradient(160deg, var(--surface), var(--bg-alt))",
        border: "1px solid var(--border-strong)",
        boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field">
          <input id="name" name="name" type="text" placeholder=" " required />
          <label htmlFor="name">Full name</label>
        </div>
        <div className="field">
          <input id="email" name="email" type="email" placeholder=" " required />
          <label htmlFor="email">Email address</label>
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wide mb-3" style={{ color: "var(--ink-faint)" }}>
          What&apos;s this about?
        </p>
        <div className="flex flex-wrap gap-2.5">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`chip ${topic === t ? "chip-active" : ""}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <textarea
          id="message"
          name="message"
          placeholder=" "
          required
          rows={5}
          maxLength={600}
          onChange={(e) => setMessageLength(e.target.value.length)}
        />
        <label htmlFor="message">Message</label>
        <span
          className="absolute right-4 bottom-3 text-[11px] font-mono"
          style={{ color: "var(--ink-faint)" }}
        >
          {messageLength}/600
        </span>
      </div>

      {status === "error" && (
        <p
          className="text-sm rounded-[12px] px-4 py-3"
          style={{ color: "var(--clay)", background: "rgba(255,122,80,0.08)" }}
        >
          Something went wrong sending your message. Please try again, or email us directly at{" "}
          <a href="mailto:uriiubandawaki@gmail.com" className="underline">
            uriiubandawaki@gmail.com
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-primary w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            <span>Sending</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <Send size={16} />
          </>
        )}
      </button>
    </form>
  );
}
