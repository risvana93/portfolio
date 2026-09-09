import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-elevated py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-display text-lg font-bold">
            {site.shortName}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 max-w-sm text-sm text-muted">
            © {year} {site.name}. Full Stack Developer in Kerala.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-muted transition hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Project case studies">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {site.projects.map((project) => (
              <li key={project.id}>
                <a
                  href="#portfolio"
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-muted transition hover:text-accent"
                >
                  {project.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
