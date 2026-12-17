"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error" | "fallback";

const fieldClasses =
  "mt-2 w-full border-b border-line bg-transparent pb-2.5 pt-1 text-[15px] text-paper transition-colors duration-200 placeholder:text-muted focus:border-gold";

const labelClasses = "font-mono text-[11px] uppercase tracking-[0.2em] text-gold";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setStatus("sending");
    setFallbackHref(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.status === 503) {
        const subject = encodeURIComponent(`Portfolio contact from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        setFallbackHref(`mailto:${site.email}?subject=${subject}&body=${body}`);
        setStatus("fallback");
        return;
      }
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => {
        if (status === "fallback") {
          setStatus("idle");
          setFallbackHref(null);
        }
      }}
      className="max-w-[560px]"
    >
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="flex flex-col gap-8">
        <label className="block">
          <span className={labelClasses}>Name</span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldClasses}
          />
        </label>
        <label className="block">
          <span className={labelClasses}>Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClasses}
          />
        </label>
        <label className="block">
          <span className={labelClasses}>Message</span>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="What are we building?"
            className={`${fieldClasses} resize-y`}
          />
        </label>
        <div className="flex flex-wrap items-center gap-5">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex min-h-11 items-center border border-line px-8 py-3 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-colors duration-200 hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p aria-live="polite" className="font-mono text-[11px] tracking-[0.1em]">
            {status === "sent" && (
              <span className="text-gold">Message sent — I&rsquo;ll get back to you soon.</span>
            )}
            {status === "fallback" && fallbackHref && (
              <span className="text-paper">
                Email delivery is unavailable.{" "}
                <a href={fallbackHref} className="text-gold underline underline-offset-4">
                  Open an email draft
                </a>
                .
              </span>
            )}
            {status === "error" && (
              <span className="text-paper">
                Something went wrong.{" "}
                <a href={`mailto:${site.email}`} className="text-gold underline underline-offset-4">
                  Email me directly
                </a>
                .
              </span>
            )}
          </p>
        </div>
      </div>
    </form>
  );
}
