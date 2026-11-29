/**
 * Site-wide configuration.
 * Anything wrapped in [SQUARE_BRACKETS] is a placeholder — replace before going live.
 */

export const site = {
  name: "MD Shahin Babu",
  shortName: "Shahin",
  initials: "SB",
  role: "Backend developer",
  stackLine: "Node.js, Express, Go",
  location: "Dhaka, Bangladesh",
  tagline: "Self-taught backend developer building reliable APIs and AI-agent tooling from a phone.",
  description:
    "MD Shahin Babu (Shahin) is a self-taught backend developer from Dhaka, Bangladesh, working with Node.js, Express and Go — building APIs, automation and AI-agent tools with a mobile-first workflow.",
  /** Public site URL used for canonical, Open Graph and sitemap. Override with NEXT_PUBLIC_SITE_URL in CI. */
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://shahin-portfolio.pages.dev",
  email: "[YOUR_EMAIL]",
  links: {
    github: "https://github.com/mdshahinbabu299",
    telegram: "[YOUR_TELEGRAM_URL]",
    whatsapp: "[YOUR_WHATSAPP_URL]",
  },
} as const;

export const hero = {
  eyebrow: "Available for work",
  intro:
    "I design and ship backends that stay up: REST APIs, automation pipelines and AI-agent tooling. Mostly Node.js and Express, Go when I want a small fast binary — built and tested entirely from a Termux phone.",
  primaryCta: { label: "View projects", href: "#projects" },
  secondaryCta: { label: "Contact", href: "#contact" },
} as const;

export const about = {
  paragraphs: [
    "I'm Shahin, a self-taught backend developer based in Dhaka. I learned by reading source code, breaking things and rebuilding them — no CS degree, just a terminal and a lot of commits.",
    "My workflow is mobile-first: I write code, run git and drive CI straight from Termux on Android. Heavy builds, tests and packaging run in the cloud on GitHub Actions.",
    "Right now I'm building AI-agent tools — an Android coding agent with chat, agents, MCP support, skills and cloud builds — and keeping the backend contracts behind them clean and typed.",
  ],
  facts: [
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Focus", value: "Backend & APIs" },
    { label: "Workflow", value: "Termux · GitHub Actions" },
    { label: "Open to", value: "Freelance & full-time" },
  ],
} as const;

export const howIBuild = [
  { step: "01", title: "Idea", text: "Write the problem down, sketch the smallest useful version." },
  { step: "02", title: "Plan", text: "Data model and API contracts first — typed, versioned, documented." },
  { step: "03", title: "Build in cloud", text: "Move fast from Termux; installs, builds and tests run on GitHub Actions." },
  { step: "04", title: "Test", text: "Lint, typecheck and CI on every push. Nothing ships red." },
  { step: "05", title: "Ship", text: "Deploy behind a PR, watch the logs, verify the live URL." },
] as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;
