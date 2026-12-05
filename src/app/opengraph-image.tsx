import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = "Sana Lashari — Full Stack Engineer & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#07090d",
          backgroundImage: "radial-gradient(ellipse at 85% 90%, rgba(18,70,84,0.7), transparent 60%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#9ca3af", letterSpacing: 4, textTransform: "uppercase" }}>
          {PROFILE.siteUrl.replace(/^https?:\/\//, "")}
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 24 }}>Sana Lashari</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 12, color: "#e5e7eb" }}>
          Full Stack Engineer &amp; AI Engineer
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 48 }}>
          {["React.js", "Next.js", "TypeScript", "Laravel", "AI Integrations"].map((t) => (
            <div
              key={t}
              style={{ display: "flex", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 999, padding: "10px 22px", fontSize: 24 }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
