"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project, type ProjectLink } from "@/data/projects";
import { Section } from "@/components/section";
import { EASE_OUT } from "@/components/motion";
import { IconArrowUpRight, IconGithub } from "@/components/icons";

const statusStyles: Record<Project["status"], string> = {
  shipped: "border-brand/35 bg-brand/10 text-brand",
  "in-progress": "border-amber-400/30 bg-amber-400/10 text-amber-500 dark:text-amber-300",
  planned: "border-line-strong bg-surface-strong text-muted",
};

const statusLabels: Record<Project["status"], string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  planned: "Planned",
};

function isPlaceholder(value: string) {
  return value.trim().startsWith("[");
}

/** Renders a link only when its href is real; placeholders stay visible but inert. */
function ProjectAction({ link }: { link: ProjectLink }) {
  const placeholder = isPlaceholder(link.href);

  if (placeholder) {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line-strong px-3 py-1.5 font-mono text-[11.5px] text-faint"
        title="Placeholder link — edit data/projects.ts"
      >
        {link.label}: placeholder
      </span>
    );
  }

  const external = link.href.startsWith("http");

  return (
    <a
      href={link.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-strong px-3 py-1.5 text-[12px] font-medium text-ink transition-colors hover:border-brand/50 hover:text-brand"
    >
      {link.kind === "source" ? <IconGithub size={13} aria-hidden="true" /> : null}
      {link.label}
      <IconArrowUpRight size={13} aria-hidden="true" />
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay: reduce ? 0 : index * 0.07, ease: EASE_OUT }}
      whileHover={reduce ? undefined : { y: -4 }}
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        setSpot({ x: event.clientX - rect.left, y: event.clientY - rect.top, active: true });
      }}
      onPointerLeave={() => setSpot((value) => ({ ...value, active: false }))}
      className={`glass group relative flex flex-col overflow-hidden rounded-lg p-6 transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-glow md:p-7 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Cursor spotlight — cheap, GPU-friendly radial gradient. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spot.active
            ? `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, color-mix(in oklab, var(--accent) 14%, transparent), transparent 65%)`
            : undefined,
        }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="font-mono text-[11.5px] tracking-[0.14em] text-faint">
          {String(index + 1).padStart(2, "0")} · {project.year}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${statusStyles[project.status]}`}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          {statusLabels[project.status]}
        </span>
      </div>

      <h3
        className={`relative mt-5 font-semibold tracking-[-0.02em] text-ink ${
          project.featured ? "text-[1.5rem] md:text-[1.75rem]" : "text-[1.25rem]"
        }`}
      >
        {project.title}
      </h3>
      <p className="relative mt-1 text-[13.5px] font-medium text-brand/90">{project.subtitle}</p>
      <p className="relative mt-3 max-w-prose flex-1 text-[14.5px] leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="relative mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-line bg-bg-elev/60 px-2.5 py-1 font-mono text-[11px] text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="relative mt-6 flex flex-wrap items-center gap-2">
        {project.links.map((link) => (
          <ProjectAction key={`${project.id}-${link.label}`} link={link} />
        ))}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built and shipped."
      description="Backend services, mobile tools and the automation around them. Cards are driven by a single typed file — easy to keep current."
    >
      <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
