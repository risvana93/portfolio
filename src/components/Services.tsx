import { site } from "@/data/site";

export function Services() {
  return (
    <section id="services" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          What I Do
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          My Services
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Frontend, backend, and full stack development for product teams —
          React and Next.js interfaces, Node.js and GraphQL APIs, and the
          features that connect them.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {site.services.map((service, index) => (
            <article
              key={service.title}
              className="group relative border-t border-line pt-8 transition hover:border-accent"
            >
              <span className="font-display text-4xl font-bold text-foreground/10 transition group-hover:text-accent/30">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold">
                {service.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-accent">
                {service.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
