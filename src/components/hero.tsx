"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/components/motion";
import { hero, site } from "@/data/site";
import { IconArrowRight, IconGithub, IconSparkle } from "@/components/icons";

const HEADLINE = ["Backend", "that", "ships."];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="section-shell relative flex min-h-[calc(100svh-4rem)] flex-col justify-center pb-16 pt-28 md:pb-24 md:pt-32"
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="flex flex-wrap items-center gap-3"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1.5 text-[12px] font-medium tracking-wide text-brand">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
          </span>
          {hero.eyebrow}
        </span>
        <span className="font-mono text-[12px] text-faint">{site.location}</span>
      </motion.div>

      <h1
        id="hero-title"
        className="mt-7 max-w-4xl text-[clamp(2.6rem,11vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink"
      >
        <span className="sr-only">
          {site.name} — {site.role}, {site.stackLine}
        </span>
        <span aria-hidden="true" className="block">
          {HEADLINE.map((word, index) => (
            <span key={word} className="inline-block overflow-hidden pb-[0.08em] pr-[0.22em] align-top">
              <motion.span
                className={`inline-block ${index === 0 ? "text-gradient animate-shimmer" : ""}`}
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + index * 0.09, ease: EASE_OUT }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </h1>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT }}
        className="mt-6 grid max-w-4xl gap-6 md:mt-8 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-10"
      >
        <div>
          <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-muted">
            {site.name}
            <span className="mx-2 text-faint">/</span>
            <span className="text-ink">{site.role}</span>
          </p>
          <p className="mt-1 font-mono text-[13px] text-faint">{site.stackLine}</p>
          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-muted md:text-base">
            {hero.intro}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
          <a
            href={hero.primaryCta.href}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-ink shadow-glow transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            {hero.primaryCta.label}
            <IconArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={hero.secondaryCta.href}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3.5 text-[15px] font-semibold text-ink backdrop-blur transition-colors duration-200 hover:border-brand/50 hover:text-brand"
          >
            {hero.secondaryCta.label}
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-[13px] text-faint md:mt-20"
      >
        <span className="inline-flex items-center gap-2">
          <IconSparkle size={15} className="text-brand" />
          Node.js · Express · Go · Python
        </span>
        <a
          href={site.links.github}
          className="inline-flex items-center gap-2 transition-colors hover:text-ink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconGithub size={15} />
          mdshahinbabu299
        </a>
        <span className="hidden sm:inline">Built from a phone · Termux → GitHub Actions</span>
      </motion.div>
    </section>
  );
}
