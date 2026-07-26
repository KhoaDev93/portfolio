import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card: avatar + name + role, matching the site's dark theme. */
export default function OpenGraphImage() {
  const avatar = readFileSync(join(process.cwd(), "public", "avatar.svg"));
  const avatarSrc = `data:image/svg+xml;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 72,
          padding: "0 96px",
          background:
            "radial-gradient(circle at 25% 15%, #14283a 0%, #05060a 55%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarSrc}
          alt=""
          width={300}
          height={300}
          style={{ borderRadius: 9999, border: "5px solid #22d3ee" }}
        />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#22d3ee", letterSpacing: 6 }}>
            {siteConfig.role.toUpperCase()}
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              color: "#e4e8f1",
              lineHeight: 1.1,
              marginTop: 16,
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#8b93a7",
              marginTop: 24,
              lineHeight: 1.4,
            }}
          >
            I build high-performance web experiences.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#a78bfa",
              marginTop: 32,
            }}
          >
            Next.js · TypeScript · Tailwind CSS · Framer Motion
          </div>
        </div>
      </div>
    ),
    size,
  );
}
