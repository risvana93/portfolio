"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={ref}
      className="border-t border-line bg-bg-elevated/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Professional Skills
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          My Talent
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          The tools I use as a Full Stack Developer in Kerala: React, Next.js,
          TypeScript, Node.js, GraphQL, Prisma, PostgreSQL, and Tailwind CSS.
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {site.skills.map((skill, index) => (
            <div key={skill.name}>
              <div className="flex items-end justify-between gap-4">
                <h3 className="font-display text-lg font-semibold">
                  {skill.name}
                </h3>
                <span className="text-sm font-medium text-accent">
                  {skill.level}%
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{skill.detail}</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-sm bg-surface">
                <div
                  className={`h-full rounded-sm bg-accent ${
                    visible ? "animate-draw-bar" : "scale-x-0"
                  }`}
                  style={{
                    width: `${skill.level}%`,
                    animationDelay: `${index * 0.1}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {site.skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
