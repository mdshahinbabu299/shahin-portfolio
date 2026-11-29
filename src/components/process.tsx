"use client";

import { motion, useReducedMotion } from "framer-motion";
import { howIBuild } from "@/data/site";
import { Section } from "@/components/section";
import { EASE_OUT } from "@/components/motion";

/**
 * "How I build" strip: a horizontal timeline on desktop, vertical on mobile.
 * The connecting line is a CSS gradient — no SVG path animation needed.
 */
export function Process() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="process"
      eyebrow="How I build"
      title="Idea → ship, without the guesswork."
      description="A short, repeatable loop that keeps quality high even when everything runs from a phone."
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-[27px] top-6 bottom-6 w-px bg-gradient-to-b from-brand/50 via-line to-transparent md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute left-6 right-6 top-[49px] hidden h-px bg-gradient-to-r from-brand/50 via-line to-transparent md:block"
        />
        <ol className="relative grid gap-3 md:grid-cols-5 md:gap-3">
        {howIBuild.map((item, index) => (
          <motion.li
            key={item.step}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.08, ease: EASE_OUT }}
            className="relative flex gap-4 md:flex-col md:gap-0 md:rounded-md md:border md:border-line md:bg-surface md:p-4 md:pt-5 md:backdrop-blur"
          >
            <div className="relative z-10 flex shrink-0 flex-col items-center md:items-start">
              <span className="grid size-[54px] place-items-center rounded-full border border-line-strong bg-bg font-mono text-[12px] font-semibold text-brand md:size-11 md:border-brand/40 md:bg-bg-elev">
                {item.step}
              </span>
            </div>
            <div className="pb-4 md:mt-4 md:pb-0">
              <h3 className="text-[15px] font-semibold text-ink">{item.title}</h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{item.text}</p>
            </div>
          </motion.li>
        ))}
        </ol>
      </div>
    </Section>
  );
}
