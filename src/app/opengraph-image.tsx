import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.role} · ${site.stackLine}`;

/**
 * Open Graph image, generated at build time (static export).
 * Uses system-safe fonts and inline styles only — no network fetches.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#07090c",
          color: "#eef2f5",
          position: "relative",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background: "radial-gradient(circle at center, rgba(45,212,191,0.28), rgba(45,212,191,0) 70%)",
          }}
        />
        {/* Grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.16)",
              background: "rgba(255,255,255,0.05)",
              color: "#2dd4bf",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            SB
          </div>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 2, color: "#a3aeb9" }}>
            {site.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 42, color: "#2dd4bf", fontWeight: 600 }}>
            {site.role} — {site.stackLine}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#6f7b87" }}>
          <div style={{ display: "flex" }}>Node.js · Express · Go · GitHub Actions · Android</div>
          <div style={{ display: "flex", color: "#a3aeb9" }}>github.com/mdshahinbabu299</div>
        </div>
      </div>
    ),
    size,
  );
}
