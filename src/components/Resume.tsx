"use client";

import { useState } from "react";
import { site } from "@/data/site";

type Item = {
  title: string;
  meta: string;
  body: string | string[];
};

function Accordion({
  heading,
  items,
  defaultOpen = 0,
}: {
  heading: string;
  items: Item[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div>
      <h3 className="font-display text-xl font-semibold">{heading}</h3>
      <ul className="mt-6 space-y-3">
        {items.map((item, index) => {
          const isOpen = open === index;
          return (
            <li key={`${item.title}-${item.meta}`} className="border border-line">
              <button
                type="button"
                className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left sm:px-5"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span>
                  <span className="block font-medium text-foreground">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {item.meta}
                  </span>
                </span>
                <span
                  className={`mt-1 text-accent transition ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden
                >
                  +
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-line px-4 py-4 text-sm leading-relaxed text-muted sm:px-5">
                  {Array.isArray(item.body) ? (
                    <ul className="space-y-2">
                      {item.body.map((line) => (
                        <li key={line} className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:bg-accent">
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>{item.body}</p>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Resume() {
  return (
    <section
      id="resume"
      className="border-t border-line bg-bg-elevated/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Resume
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          My Story
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Education, experience, and certifications of {site.name} — Full Stack
          Developer based in Kerala, currently building live products at
          Wecypher Creative Consultants.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-3">
          <Accordion
            heading="Education"
            items={site.education.map((item) => ({
              title: item.title,
              meta: `${item.place} · ${item.period}`,
              body: item.detail,
            }))}
          />
          <Accordion
            heading="Experience"
            items={site.experience.map((item) => ({
              title: item.role,
              meta: `${item.company} · ${item.period}`,
              body: [...item.details],
            }))}
          />
          <Accordion
            heading="Certifications"
            items={site.certifications.map((item) => ({
              title: item.title,
              meta: item.place,
              body: item.detail,
            }))}
          />
        </div>

        <div className="mt-12">
          <a
            href={site.cvPath}
            download
            className="inline-flex items-center justify-center border border-foreground/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition hover:border-accent hover:bg-accent-soft hover:text-accent"
          >
            Download full CV
          </a>
        </div>
      </div>
    </section>
  );
}
