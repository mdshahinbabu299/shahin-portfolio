/**
 * Inline SVG icon set.
 * Kept as local SVG instead of an icon package: no dependency, no extra request,
 * and each path inherits `currentColor` so it follows the theme.
 */
import type { SVGProps } from "react";
import type { SkillIcon as SkillIconId } from "@/data/skills";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...props,
  };
}

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function IconGithub(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconTelegram(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M21.7 3.3 18.6 20c-.23 1.03-.85 1.29-1.72.8l-4.76-3.5-2.3 2.2c-.25.26-.47.47-.96.47l.34-4.87 8.87-8c.39-.34-.08-.53-.6-.19L6.2 13.02l-4.72-1.48c-1.02-.32-1.04-1.02.21-1.51l18.4-7.1c.86-.31 1.6.2 1.32 1.06l-.71.31Z" />
    </svg>
  );
}

export function IconWhatsApp(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.35-1.4a9.82 9.82 0 0 0 4.69 1.2h.01c5.43 0 9.84-4.4 9.84-9.84 0-2.63-1.02-5.1-2.88-6.96A9.78 9.78 0 0 0 12.04 2Zm0 1.8c2.15 0 4.17.84 5.69 2.36a8 8 0 0 1 2.36 5.69c0 4.44-3.62 8.05-8.06 8.05a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.82-3.03-.19-.31a8.07 8.07 0 0 1-1.23-4.2c0-4.45 3.61-8.06 8.05-8.06Zm-3.72 4.1c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.77.13.18 1.88 2.97 4.63 4.05 2.28.9 2.75.72 3.25.67.5-.04 1.6-.65 1.83-1.29.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.53-.31-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.13-.6-1.46-.83-1.99-.22-.52-.43-.45-.6-.46h-.52Z" />
    </svg>
  );
}

export function IconSun(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
    </svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function IconSparkle(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />
    </svg>
  );
}

/* ---------- Skill icons ---------- */

const skillIcons: Record<SkillIconId, React.ReactNode> = {
  node: (
    <>
      <path d="M12 2.6 20.3 7.3v9.4L12 21.4 3.7 16.7V7.3L12 2.6Z" />
      <path d="M9.2 15.3V9.4l5.6 5.9V9.4" />
    </>
  ),
  express: (
    <>
      <path d="M3 18 9.5 6l6.5 12" />
      <path d="M12 12h9" />
    </>
  ),
  go: (
    <>
      <circle cx="8.5" cy="12" r="2.2" />
      <circle cx="16.5" cy="12" r="2.2" />
      <path d="M2 12h1.5M20.5 12H22" />
    </>
  ),
  python: (
    <>
      <path d="M12 3c-3 0-4 1-4 3v2h8v1H7C5 9 4 10.2 4 12.5S5 16 7 16h1v-3c0-1.6 1.2-2.5 3-2.5h4c1.6 0 2.5-.9 2.5-2.5V6c0-2-1.5-3-5.5-3Z" />
      <circle cx="9.5" cy="6" r=".6" fill="currentColor" />
      <path d="M12 21c3 0 4-1 4-3v-2H8v-1h9c2 0 3-1.2 3-3.5S19 8 17 8h-1v3c0 1.6-1.2 2.5-3 2.5H9c-1.6 0-2.5.9-2.5 2.5V18c0 2 1.5 3 5.5 3Z" />
      <circle cx="14.5" cy="18" r=".6" fill="currentColor" />
    </>
  ),
  bash: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </>
  ),
  actions: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m10 8.5 5 3.5-5 3.5v-7Z" />
    </>
  ),
  linux: (
    <>
      <path d="M12 3c-2 0-3 1.7-3 3.7 0 1.6-.4 2.6-1.4 4.1C6.4 12.5 5 14.4 5 16.4 5 19 8 21 12 21s7-2 7-4.6c0-2-1.4-3.9-2.6-5.6-1-1.5-1.4-2.5-1.4-4.1C15 4.7 14 3 12 3Z" />
      <path d="M10.2 7.2h.01M13.8 7.2h.01M10.5 20l1.5-2 1.5 2" />
    </>
  ),
  android: (
    <>
      <path d="M5 16V10a7 7 0 0 1 14 0v6" />
      <path d="M5 15.5h14" />
      <path d="M7 6 5.5 4M17 6l1.5-2" />
      <path d="M5 16v1.5c0 .3.2.5.5.5h13c.3 0 .5-.2.5-.5V16" />
      <path d="M9.2 11.5h.01M14.8 11.5h.01" />
    </>
  ),
  kotlin: (
    <>
      <path d="M4 4h16L4 20V4Z" />
      <path d="M4 12 12 4" />
    </>
  ),
  typescript: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5h5M10.5 10.5V17" />
      <path d="M13 16.8c.5.5 1.2.7 1.9.7 1.1 0 1.8-.6 1.8-1.5 0-.9-.6-1.2-1.5-1.5-.7-.2-1.1-.4-1.1-.8 0-.4.3-.6.9-.6.5 0 .9.2 1.3.5" />
    </>
  ),
};

export function SkillIcon({ id, ...props }: IconProps & { id: SkillIconId }) {
  return (
    <svg {...base(props)} strokeWidth={1.5}>
      {skillIcons[id] ?? skillIcons.bash}
    </svg>
  );
}
