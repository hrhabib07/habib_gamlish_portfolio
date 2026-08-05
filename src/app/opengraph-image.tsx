import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} - Founder of Gamlish`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0C172A 0%, #14304f 55%, #66BBE7 140%)",
          color: "#FEFEFE",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#90D2F2",
            fontWeight: 600,
          }}
        >
          Founder and Full-Stack Developer
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              maxWidth: 980,
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "rgba(254,254,254,0.85)",
              maxWidth: 860,
              lineHeight: 1.35,
            }}
          >
            Building Gamlish, Bangladesh's first gamified English learning
            platform.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            fontSize: 26,
            color: "#90D2F2",
          }}
        >
          <span>habib.gamlish.com</span>
          <span>gamlish.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
