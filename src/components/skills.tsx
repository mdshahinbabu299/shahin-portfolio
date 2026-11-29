import { skillGroups } from "@/data/skills";
import { Section } from "@/components/section";
import { IconCheck, SkillIcon } from "@/components/icons";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The tools I actually reach for."
      description="Grouped by job, not by buzzword. Everything listed is something I use to build or ship."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="glass group/card relative overflow-hidden rounded-lg p-5 transition-colors duration-300 hover:border-line-strong md:p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-40 rounded-full bg-brand/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover/card:opacity-100"
            />
            <header className="relative">
              <h3 className="text-[17px] font-semibold tracking-tight text-ink">{group.title}</h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{group.blurb}</p>
            </header>

            <ul className="relative mt-5 divide-y divide-line">
              {group.skills.map((skill) => (
                <li
                  key={`${group.title}-${skill.name}`}
                  className="flex items-center gap-3 py-2.5"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-[10px] border border-line bg-surface-strong text-brand">
                    <SkillIcon id={skill.icon} size={16} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-medium text-ink">{skill.name}</span>
                    {skill.note ? (
                      <span className="block font-mono text-[11px] text-faint">{skill.note}</span>
                    ) : null}
                  </span>
                  <IconCheck size={14} className="shrink-0 text-brand/70" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
