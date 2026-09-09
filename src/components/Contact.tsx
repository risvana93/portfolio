"use client";

import { FormEvent, useState } from "react";
import { site } from "@/data/site";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");

    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      subject || `Portfolio inquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setStatus("sent");
    form.reset();
  }

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Contact Me
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s Talk About Ideas
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Looking for a Full Stack Developer in Kerala for React, Next.js, or
          Node.js work? Email, call, or send a message — I am open to
          opportunities.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Address
              </dt>
              <dd className="mt-2 text-foreground">{site.location}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Freelance
              </dt>
              <dd className="mt-2 text-foreground">Open to opportunities</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${site.email}`}
                  className="text-foreground transition hover:text-accent"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Phone
              </dt>
              <dd className="mt-2">
                <a
                  href={`tel:${site.phone}`}
                  className="text-foreground transition hover:text-accent"
                >
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <form
            onSubmit={onSubmit}
            className="grid gap-5 border border-line bg-bg-elevated/40 p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Your Full Name *
                </span>
                <input
                  required
                  name="name"
                  className="mt-2 w-full border border-line bg-bg px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Your Email Address *
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  className="mt-2 w-full border border-line bg-bg px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Your Subject *
              </span>
              <input
                required
                name="subject"
                className="mt-2 w-full border border-line bg-bg px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Your Message *
              </span>
              <textarea
                required
                name="message"
                rows={5}
                className="mt-2 w-full resize-y border border-line bg-bg px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
              />
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex w-fit items-center justify-center bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#041312] transition hover:brightness-110"
            >
              Send Message
            </button>
            {status === "sent" && (
              <p className="text-sm text-accent">Opening your email client…</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
