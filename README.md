# shahin-portfolio

Personal portfolio for **MD Shahin Babu (Shahin)** — self-taught backend developer from Dhaka.
Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · static export → Cloudflare Pages.

No ads, no analytics, no cookies.

---

## 1. Local development

Requires Node.js **20.9+** (CI uses 22).

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm start          # serve ./out locally
```

Quality gates (same as CI):

```bash
npm run lint
npm run typecheck
npm run build
```

> All builds and installs run in **GitHub Actions**, not on the phone. The local loop is for editing only.

---

## 2. Editing content

Everything you will normally change lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, role, location, email, social links, hero copy, about text, “How I build” steps, nav |
| `src/data/projects.ts` | Project cards (title, subtitle, description, tech tags, links, year, status, featured) |
| `src/data/skills.ts` | Skill groups and items (icons resolve by id in `src/components/icons.tsx`) |

### Add or edit a project

Open `src/data/projects.ts` and edit an object:

```ts
{
  id: "unique-slug",
  title: "My Project",
  subtitle: "One line under the title",
  description: "What it does, who it is for, and one measurable result.",
  tech: ["Node.js", "Express", "PostgreSQL"],
  links: [
    { label: "Source", href: "https://github.com/mdshahinbabu299/repo", kind: "source" },
    { label: "Live", href: "https://example.com", kind: "live" },
  ],
  year: "2026",
  status: "shipped",     // "shipped" | "in-progress" | "planned"
  featured: true,        // optional: spans two columns on desktop
}
```

- Links whose `href` starts with `[` render as an inert “placeholder” chip, so a half-filled card never ships a broken link.
- Order in the array is the order on the page.
- The grid is 1 column on mobile, 2 on tablet, 3 on desktop.

### Change the accent color

`src/app/globals.css` → `:root` (`--accent`, `--accent-ink`, `--glow-a`) and `[data-theme="light"]` for the light palette.

### Set the public URL

Canonical URL, sitemap, robots and Open Graph all use `NEXT_PUBLIC_SITE_URL`:

```bash
gh variable set NEXT_PUBLIC_SITE_URL --body "https://shahinlab.cv"
```

Leave it unset to fall back to `https://shahin-portfolio.pages.dev`.

---

## 3. CI

`.github/workflows/ci.yml` runs on every pull request to `main` and on pushes to feature branches:

1. `npm ci`
2. `npm run lint`
3. `npm run typecheck`
4. `npm run build` (static export)
5. asserts `out/index.html`, `out/sitemap.xml`, `out/robots.txt` exist
6. uploads `out/` as a `static-site` artifact

---

## 4. Deploy

### GitHub Pages (active)

The repo is public, so the site deploys to GitHub Pages:

- Live: https://mdshahinbabu299.github.io/shahin-portfolio/
- `main` deploys automatically on push (`.github/workflows/pages.yml`).
- Manual deploy of any ref:

  ```bash
  gh workflow run pages.yml --ref feat/portfolio-site
  ```

Because Pages serves the site under `/shahin-portfolio/`, that workflow builds with
`NEXT_PUBLIC_BASE_PATH=/shahin-portfolio` (handled by `next.config.ts`).
Optionally set the canonical URL used by sitemap/robots/OG:

```bash
gh variable set NEXT_PUBLIC_SITE_URL --body "https://mdshahinbabu299.github.io/shahin-portfolio"
```

### Cloudflare Pages (optional alternative)

1. Create a Cloudflare Pages project (direct upload, no Git integration needed):

   ```bash
   npx wrangler pages project create shahin-portfolio --production-branch main
   ```

2. Create an API token: Cloudflare dashboard → **My Profile → API Tokens → Create Token** → use the “Edit Cloudflare Workers” template, or a custom token with:
   - Account → **Cloudflare Pages: Edit**
   - User → **User Details: Read**

3. Set repository secrets (values never touch the repo):

   ```bash
   gh secret set CLOUDFLARE_API_TOKEN     # the API token from step 2
   gh secret set CLOUDFLARE_ACCOUNT_ID    # dashboard → Workers & Pages → Account ID
   gh secret set CLOUDFLARE_PROJECT_NAME  # e.g. shahin-portfolio
   ```

4. Deploy manually:

   ```bash
   gh workflow run deploy.yml --ref main
   ```

   The workflow builds with no basePath (root-domain hosting), lints and typechecks, then
   runs `wrangler pages deploy out`.

5. Custom domain: Pages project → **Custom domains** → add `shahinlab.cv` and point DNS as Cloudflare instructs. Then update `NEXT_PUBLIC_SITE_URL`.

---

## 5. Placeholders to fill

Search for `[` placeholders:

```bash
grep -rn "\[YOUR_\|\[PLACEHOLDER\|\[PROJECT_\|\[SHORT_\|\[ONE_LINE\|\[TECH\]" src/
```

| Placeholder | File | Used for |
| --- | --- | --- |
| `[YOUR_EMAIL]` | `src/data/site.ts` | Contact card, mailto form |
| `[YOUR_TELEGRAM_URL]` | `src/data/site.ts` | Telegram contact card |
| `[YOUR_WHATSAPP_URL]` | `src/data/site.ts` | WhatsApp contact card |
| `[YOUR_TELEGRAM_HANDLE]`, `[YOUR_WHATSAPP_NUMBER]` | `src/components/contact.tsx` | Display text for the two cards |
| `[YOUR_AGENT_REPO_URL]`, `[YOUR_AGENT_CASE_STUDY_URL]` | `src/data/projects.ts` | Mobile AI coding agent project |
| `[YOUR_SENSOR_CHECKER_REPO_URL]` | `src/data/projects.ts` | Sensor Checker project |
| `[PROJECT_NAME]`, `[ONE_LINE_SUMMARY]`, `[SHORT_DESCRIPTION…]`, `[TECH]` | `src/data/projects.ts` | Third placeholder project |
| `[YOUR_REPO_URL]`, `[YOUR_LIVE_URL]` | `src/data/projects.ts` | Third project links |

---

## 6. Project structure

```
src/
  app/
    layout.tsx           # fonts, metadata, theme boot script, JSON-LD
    page.tsx             # section composition
    globals.css          # design tokens + utilities (Tailwind v4)
    opengraph-image.tsx  # generated OG image (1200×630)
    icon.svg, apple-icon.tsx
    sitemap.ts, robots.ts
    not-found.tsx
  components/            # one file per section + shared primitives
  data/                  # typed content: site, projects, skills
.github/workflows/       # ci.yml, deploy.yml
```

---

## 7. Notes

- `output: "export"` means no server routes: the contact form composes a `mailto:` link.
- Reduced motion is respected globally (`prefers-reduced-motion` + Framer Motion `useReducedMotion`).
- Dark is the default theme; the toggle stores the choice in `localStorage` and applies it before first paint.
