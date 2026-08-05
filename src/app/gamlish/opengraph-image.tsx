import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = "Gamlish case study by MD Habibur Rahman";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(145deg, #0C172A 10%, #1a3a5c 60%, #66BBE7 130%)",
          color: "#FEFEFE",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#90D2F2", letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 600 }}>
          Case study
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 700, letterSpacing: -2 }}>
            Gamlish
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "rgba(254,254,254,0.85)", maxWidth: 900, lineHeight: 1.35 }}>
            Bangladesh's first gamified English learning platform. Founded and
            built by {siteConfig.name}.
          </div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 24, color: "#90D2F2" }}>
          <span>100+ users</span>
          <span>40+ paid before launch</span>
          <span>21 missions</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
