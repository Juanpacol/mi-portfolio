import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hero, siteMeta } from "@/data/content";

export const alt = siteMeta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          gap: 72,
          padding: "0 96px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 320,
            height: 320,
            borderRadius: 80,
            background: "#f5f5f5",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <img src={avatar} width={320} height={320} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 616 }}>
          <div style={{ fontSize: 68, fontWeight: 700, color: "#0a0a0a", letterSpacing: -2 }}>
            {siteMeta.name}
          </div>
          <div style={{ fontSize: 40, color: "#737373", lineHeight: 1.25 }}>{hero.tagline}</div>
          <div style={{ fontSize: 28, color: "#a3a3a3", marginTop: 12 }}>
            {`AI Engineer · ${hero.location}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
