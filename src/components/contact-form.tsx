"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { CheckIcon, ArrowRightIcon } from "./icons";

const topics = [
  "General question",
  "Special order request",
  "Nutrition / diet advice",
  "Adventure gear",
  "Something else",
];

type Status = "idle" | "submitting" | "success";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: topics[0],
    message: "",
  });

  const update =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulated submission — provides a mailto fallback so messages still reach the shop.
    setTimeout(() => setStatus("success"), 700);
  };

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `[${form.topic}] from ${form.name || "website"}`
  )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)}`;

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-line bg-cream p-10 text-center shadow-card">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-cream">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="text-2xl font-semibold text-pine">Thanks, {form.name || "friend"}!</h3>
        <p className="max-w-md text-muted">
          Your message is ready to send. To make sure it reaches us right away,
          tap below to open it in your email app — or give us a call during shop
          hours.
        </p>
        <a
          href={mailto}
          className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-deep"
        >
          Send your message <ArrowRightIcon className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={() => {
            setForm({ name: "", email: "", topic: topics[0], message: "" });
            setStatus("idle");
          }}
          className="text-sm font-medium text-muted underline-offset-4 hover:text-pine hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-line bg-cream p-8 shadow-card"
    >
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name">
            <input
              required
              type="text"
              value={form.name}
              onChange={update("name")}
              placeholder="Jamie Rivers"
              className={inputCls}
            />
          </Field>
          <Field label="Email">
            <input
              required
              type="email"
              value={form.email}
              onChange={update("email")}
              placeholder="you@email.com"
              className={inputCls}
            />
          </Field>
        </div>

        <Field label="What's this about?">
          <select value={form.topic} onChange={update("topic")} className={inputCls}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>

        <Field label="Message">
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={update("message")}
            placeholder="Tell us about your pet and how we can help…"
            className={`${inputCls} resize-y`}
          />
        </Field>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-amber-deep disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
          {status !== "submitting" && <ArrowRightIcon className="h-4 w-4" />}
        </button>
        <p className="text-center text-xs text-muted">
          Prefer to talk? Call us at{" "}
          <a href={site.phoneHref} className="font-semibold text-amber-deep">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-moss focus:ring-2 focus:ring-moss/30";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-pine">
        {label}
      </span>
      {children}
    </label>
  );
}
