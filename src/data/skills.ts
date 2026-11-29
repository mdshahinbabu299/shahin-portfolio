/**
 * Skills grouped for the Skills section.
 * Each item maps to an inline SVG icon in `src/components/SkillIcon.tsx`.
 * Unknown icon ids fall back to a generic terminal icon, so adding a skill is safe.
 */

export type SkillIcon =
  | "node"
  | "go"
  | "python"
  | "bash"
  | "actions"
  | "linux"
  | "android"
  | "kotlin"
  | "typescript"
  | "express";

export type Skill = {
  name: string;
  note?: string;
  icon: SkillIcon;
};

export type SkillGroup = {
  title: string;
  blurb: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    blurb: "APIs, services and the glue between them.",
    skills: [
      { name: "Node.js", icon: "node", note: "runtime" },
      { name: "Express", icon: "express", note: "REST APIs" },
      { name: "Go", icon: "go", note: "small, fast binaries" },
      { name: "Python", icon: "python", note: "scripts & tooling" },
    ],
  },
  {
    title: "Infra & automation",
    blurb: "Everything that builds, tests and ships the code.",
    skills: [
      { name: "GitHub Actions", icon: "actions", note: "CI/CD" },
      { name: "Bash", icon: "bash", note: "automation" },
      { name: "Linux", icon: "linux", note: "Termux / servers" },
      { name: "TypeScript", icon: "typescript", note: "typed contracts" },
    ],
  },
  {
    title: "Mobile",
    blurb: "Shipping client apps for the platform I develop on.",
    skills: [
      { name: "Android", icon: "android", note: "platform" },
      { name: "Expo / React Native", icon: "android", note: "cross-platform" },
      { name: "Kotlin", icon: "kotlin", note: "native builds" },
    ],
  },
];
