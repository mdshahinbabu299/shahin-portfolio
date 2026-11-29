import type { NextConfig } from "next";

/**
 * Static export configuration.
 *
 * - `output: "export"` writes a fully static site to `out/` (Cloudflare Pages ready).
 * - `trailingSlash` keeps URLs as `/<page>/` so static hosting resolves `index.html`.
 * - `images.unoptimized` is required because the Next.js image optimizer needs a server.
 * - `basePath` is empty by default (root-domain hosting, e.g. Cloudflare Pages).
 *   Set NEXT_PUBLIC_BASE_PATH when hosting under a subdirectory,
 *   e.g. NEXT_PUBLIC_BASE_PATH=/shahin-portfolio for GitHub project pages.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
