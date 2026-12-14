import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { en } from "@/data/content.en";
import { siteMeta } from "@/data/content";

export const alt = "Juan Pablo Botero: AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const card = {
  display: "flex",
  flexDirection: "column",
  background: "#f5f5f5",
  borderRadius: 40,
  padding: 40,
} as const;

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/juan.png"));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;
  const { about } = en;
  const role = about.experience.roles[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          gap: 20,
          padding: 48,
          background: "#ffffff",
        }}
      >
        <div style={{ ...card, width: 450, justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 22, color: "#a3a3a3" }}>{`${siteMeta.name} · AI Engineer`}</div>
            <div style={{ display: "flex", flexWrap: "wrap", fontSize: 40, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1 }}>
              <span style={{ color: "#0a0a0a", marginRight: 12 }}>{about.headline}</span>
              <span style={{ color: "#737373" }}>{about.headlineMuted}</span>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <img src={photoSrc} width={150} height={150} alt="" style={{ borderRadius: 28, objectFit: "cover" }} />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1 }}>
          <div style={{ ...card, flex: 1, justifyContent: "space-between" }}>
            <div style={{ fontSize: 22, color: "#737373" }}>{about.experience.label}</div>
            <div style={{ display: "flex", flexWrap: "wrap", fontSize: 46, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1 }}>
              <span style={{ color: "#0a0a0a", marginRight: 12 }}>{role.title}</span>
              <span style={{ color: "#737373" }}>{`@ ${role.company}`}</span>
            </div>
          </div>
          <div style={{ ...card, flex: 1, justifyContent: "space-between" }}>
            <div style={{ fontSize: 22, color: "#737373" }}>{about.inspires.label}</div>
            <div style={{ display: "flex", flexWrap: "wrap", fontSize: 36, fontWeight: 700, lineHeight: 1.2, letterSpacing: -0.5 }}>
              <span style={{ color: "#0a0a0a", marginRight: 10 }}>{about.inspires.strong}</span>
              <span style={{ color: "#737373" }}>{about.inspires.muted.trim()}</span>
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
