import { about, site } from "@/data/site";
import { Section } from "@/components/section";
import { Stagger, StaggerItem } from "@/components/motion";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Self-taught, terminal-first, mobile-native."
      description="No bootcamp, no CS degree — a terminal, real projects and CI that keeps me honest."
    >
      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <Stagger className="space-y-5 text-[15.5px] leading-relaxed text-muted md:text-[16.5px]">
          {about.paragraphs.map((paragraph) => (
            <StaggerItem key={paragraph.slice(0, 24)}>
              <p>{paragraph}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Stagger className="grid grid-cols-2 gap-3 self-start" stagger={0.06}>
          {about.facts.map((fact) => (
            <StaggerItem
              key={fact.label}
              className="glass rounded-md p-4 transition-colors duration-300 hover:border-brand/40"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{fact.label}</p>
              <p className="mt-1.5 text-[14px] font-medium leading-snug text-ink">{fact.value}</p>
            </StaggerItem>
          ))}
          <StaggerItem className="col-span-2">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-md border border-brand/25 bg-brand/[0.07] px-4 py-3 text-[13.5px] text-ink transition-colors hover:border-brand/60"
            >
              <span>
                Code lives on <span className="font-medium text-brand">GitHub</span>
              </span>
              <span aria-hidden="true" className="font-mono text-[12px] text-muted">
                @mdshahinbabu299 ↗
              </span>
            </a>
          </StaggerItem>
        </Stagger>
      </div>
    </Section>
  );
}
