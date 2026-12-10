import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const layers = [
    { label: "Client", tech: "React · Next.js · TypeScript", color: "#6b97ff" },
    { label: "API", tech: "Node.js · Express · JWT", color: "#eceef2" },
    { label: "Realtime", tech: "Socket.io · WebRTC", color: "#a689ff" },
    { label: "Data", tech: "PostgreSQL · MongoDB · Prisma", color: "#4cd9f5" },
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#08090b", color: "#eceef2", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1.25 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "#eceef2", color: "#08090b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700 }}>SK</div>
            <div style={{ fontSize: 26, color: "#a3a9b5" }}>{site.url.replace("https://", "")}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{site.name}</div>
            <div style={{ fontSize: 36, color: "#a3a9b5", marginTop: 18 }}>{`${site.role} · BIT Mesra`}</div>
          </div>
          <div style={{ fontSize: 24, color: "#7c8390" }}>Projects · Case studies · Blog</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18, flex: 1 }}>
          {layers.map((l) => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 18, border: "1px solid rgba(255,255,255,0.1)", background: "#0f1115", borderRadius: 18, padding: "18px 22px" }}>
              <div style={{ width: 14, height: 14, borderRadius: 7, background: l.color }} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 26, fontWeight: 600 }}>{l.label}</div>
                <div style={{ fontSize: 18, color: "#7c8390" }}>{l.tech}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
