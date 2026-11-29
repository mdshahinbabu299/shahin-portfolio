import { nav, site } from "@/data/site";
import { IconGithub } from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="section-shell py-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <span className="grid size-8 place-items-center rounded-[10px] border border-line-strong bg-surface font-mono text-[11px] text-brand">
                SB
              </span>
              {site.name}
            </a>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
              {site.role} · {site.stackLine}. Building from {site.location}.
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav aria-label="Footer">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Sections</h2>
              <ul className="mt-3 grid gap-2 text-[13.5px]">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-muted transition-colors hover:text-ink">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Elsewhere</h2>
              <ul className="mt-3 grid gap-2 text-[13.5px]">
                <li>
                  <a
                    href={site.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
                  >
                    <IconGithub size={14} aria-hidden="true" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-muted transition-colors hover:text-ink">
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[12.5px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
            Static · no trackers · no cookies
          </p>
        </div>
      </div>
    </footer>
  );
}