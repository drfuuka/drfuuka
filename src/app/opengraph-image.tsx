import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const runtime = "edge";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const years = new Date().getFullYear() - profile.since;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0B",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -80,
            width: 700,
            height: 700,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(212,168,87,0.18), rgba(212,168,87,0) 62%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 20,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#6B6862",
            fontFamily: "monospace",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#D4A857",
            }}
          />
          {profile.availability}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 104,
              lineHeight: 1,
              color: "#F0ECE5",
              letterSpacing: "-0.03em",
            }}
          >
            <div style={{ display: "flex" }}>Michael Al Furqon</div>
            <div style={{ display: "flex", color: "#D4A857", fontStyle: "italic" }}>
              Akram
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 34,
              fontSize: 26,
              color: "#A8A29A",
              maxWidth: 860,
              lineHeight: 1.45,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            {profile.statement}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(237,233,227,0.14)",
            paddingTop: 26,
            fontSize: 21,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#6B6862",
            fontFamily: "monospace",
          }}
        >
          <div style={{ display: "flex" }}>
            {profile.role} · {profile.discipline}
          </div>
          <div style={{ display: "flex", gap: 34 }}>
            <div style={{ display: "flex" }}>{years}+ Years</div>
            <div style={{ display: "flex" }}>{profile.location}</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
