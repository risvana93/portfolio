import { site } from "@/data/site";

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M4 6.5h16v11H4v-11Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="m5 7.5 7 5.5 7-5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-60" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10 lg:pb-28">
        <div>
          <p className="animate-fade-up text-sm font-medium text-muted">
            Hello, my name is
          </p>
          <h1 className="animate-fade-up delay-1 mt-3 max-w-[14ch] font-display text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl lg:max-w-none lg:text-[3.25rem] xl:text-6xl">
            {site.name}
          </h1>
          <p className="animate-fade-up delay-2 mt-4 text-xl text-muted sm:text-2xl">
            I am a{" "}
            <span className="font-semibold text-accent">{site.role}</span>
          </p>
          <p className="animate-fade-up delay-3 mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {site.tagline}
          </p>

          <div className="animate-fade-up delay-4 mt-8 flex items-center gap-4">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-muted transition hover:border-accent hover:text-accent"
              aria-label="Email"
            >
              <EmailIcon />
            </a>
          </div>

          <div className="animate-fade-up delay-5 mt-10 flex flex-wrap items-center gap-6">
            <a
              href={site.cvPath}
              download
              className="inline-flex items-center justify-center border border-foreground/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              Download CV
            </a>
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground"
            >
              <span className="h-px w-10 bg-foreground/50 transition group-hover:w-14 group-hover:bg-accent" />
              My Work
            </a>
          </div>
        </div>

        <div className="animate-fade-up delay-3 relative">
          <div className="animate-float relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-bg-soft to-bg-elevated p-8 sm:p-10">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative">
              <p className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
                {site.shortName.charAt(0)}
                <span className="text-accent">.</span>
              </p>
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-muted">
                {site.role}
              </p>
              <p className="mt-2 text-lg font-medium text-foreground">
                {site.location}
              </p>

              <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-line pt-8">
                {site.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-xs uppercase tracking-[0.16em] text-muted">
                      {stat.label}
                    </dt>
                    <dd className="mt-2 font-display text-3xl font-bold text-accent">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
