"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import { IconClose, IconMenu } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * Sticky header with a glass backdrop that fades in after scrolling.
 * On mobile it collapses to a single menu button; the panel is focus-trapped
 * by the browser because it sits before the page content in DOM order.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-ink"
      >
        Skip to content
      </a>

      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-full text-sm font-semibold tracking-tight text-ink"
          aria-label="MD Shahin Babu — back to top"
        >
          <span className="grid size-8 place-items-center rounded-[10px] border border-line-strong bg-surface font-mono text-[11px] text-brand transition-colors group-hover:border-brand/50">
            SB
          </span>
          <span className="hidden sm:inline">
            Shahin<span className="text-brand">.</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-surface px-1.5 py-1.5 backdrop-blur">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-muted transition-colors hover:bg-surface-strong hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-bg transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            Hire me
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose size={20} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t bg-bg/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-96 border-line opacity-100" : "max-h-0 border-transparent opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line/60 py-3.5 text-base font-medium text-ink"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-faint">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-5 flex w-full items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-semibold text-brand-ink"
        >
          Start a project
        </a>
      </div>
    </header>
  );
}
