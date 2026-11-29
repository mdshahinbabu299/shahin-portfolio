/**
 * Project cards shown in the Projects section.
 *
 * To add or edit a project: edit this array. Cards are rendered in order.
 * External links only render when the URL does not start with "[" (placeholder).
 * Set `featured: true` to make a card span two columns on wide screens.
 */

export type TechTag = string;

export type ProjectLink = {
  label: string;
  href: string;
  kind: "source" | "live" | "docs" | "other";
};

export type Project = {
  id: string;
  title: string;
  /** One line under the title. */
  subtitle: string;
  description: string;
  tech: TechTag[];
  links: ProjectLink[];
  year: string;
  status: "shipped" | "in-progress" | "planned";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "mobile-ai-coding-agent",
    title: "Mobile AI Coding Agent",
    subtitle: "An Android-first AI coding workspace, built from a phone",
    description:
      "Chat with AI agents that can read the repo, run tools over MCP, load skills and open pull requests — plus cloud builds so heavy work never blocks the device.",
    tech: ["Expo / React Native", "TypeScript", "MCP", "GitHub API", "GitHub Actions"],
    links: [
      { label: "Source", href: "[YOUR_AGENT_REPO_URL]", kind: "source" },
      { label: "Case study", href: "[YOUR_AGENT_CASE_STUDY_URL]", kind: "docs" },
    ],
    year: "2026",
    status: "in-progress",
    featured: true,
  },
  {
    id: "sensor-checker",
    title: "Sensor Checker",
    subtitle: "Hardware diagnostics for Android",
    description:
      "A small Android app that reads every sensor on the device — accelerometer, gyroscope, magnetometer, proximity and more — and shows live values so you can verify hardware works before a repair or a resale.",
    tech: ["Kotlin", "Jetpack Compose", "Android SDK"],
    links: [{ label: "Source", href: "[YOUR_SENSOR_CHECKER_REPO_URL]", kind: "source" }],
    year: "2026",
    status: "shipped",
  },
  {
    id: "api-starter",
    title: "[PROJECT_NAME]",
    subtitle: "[ONE_LINE_SUMMARY]",
    description:
      "[SHORT_DESCRIPTION — what it does, who it is for, and one measurable result, e.g. 'handles 1k req/s with cache-aside on Redis'.]",
    tech: ["[TECH]", "[TECH]", "[TECH]"],
    links: [
      { label: "Source", href: "[YOUR_REPO_URL]", kind: "source" },
      { label: "Live", href: "[YOUR_LIVE_URL]", kind: "live" },
    ],
    year: "2025",
    status: "shipped",
  },
];
