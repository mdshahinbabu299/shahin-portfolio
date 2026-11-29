import type { NextConfig } from "next";

/**
 * Static export configuration.
 *
 * - `output: "export"` writes a fully static site to `out/` (Cloudflare Pages ready).
 * - `trailingSlash` keeps URLs as `/<page>/` so static hosting resolves `index.html`.
 * - `images.unoptimized` is required because the Next.js image optimizer needs a server.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
