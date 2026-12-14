import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hero, siteMeta } from "@/data/content";

export const alt = siteMeta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const badges = ["1.er lugar · OmegaHack 2026", "Top 100 · Meta Hackathon", "Top 9 · NASA Space Apps"];

export default async function Image() {
  const svg = await readFile(join(process.cwd(), "public/avatar.svg"));
  const avatar = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 300,
            height: 300,
            borderRadius: 80,
            background: "#f5f5f5",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <img src={avatar} width={300} height={300} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 680 }}>
          <div style={{ fontSize: 26, color: "#a3a3a3" }}>{`AI Engineer · ${hero.location}`}</div>
          <div style={{ fontSize: 66, fontWeight: 700, color: "#0a0a0a", letterSpacing: -2 }}>
            {siteMeta.name}
          </div>
          <div style={{ fontSize: 32, color: "#737373", lineHeight: 1.25 }}>{hero.tagline}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
            {badges.map((b) => (
              <div
                key={b}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  alignSelf: "flex-start",
                  padding: "10px 22px",
                  borderRadius: 999,
                  background: "#f5f5f5",
                  fontSize: 26,
                  color: "#262626",
                }}
              >
                <div style={{ display: "flex", width: 12, height: 12, borderRadius: 999, background: "#2563eb" }} />
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
