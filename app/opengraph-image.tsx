import { ImageResponse } from "next/og";

export const alt = "HELLO GPT AI — 让每个人都能轻松用上 AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px",
          background: "#06060f",
          color: "#ededf6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 30,
            letterSpacing: 6,
            color: "#a78bfa",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "linear-gradient(135deg,#3b82f6,#8b5cf6,#a855f7)",
            }}
          />
          HELLO GPT AI
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 44,
            fontSize: 88,
            fontWeight: 800,
            color: "#ffffff",
          }}
        >
          AI for everyone
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 33,
            color: "#9c9cb6",
            maxWidth: 920,
          }}
        >
          Writing · Marketing · Office · Support · Translation · Automation
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 70,
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 320,
              height: 8,
              borderRadius: 999,
              background: "linear-gradient(90deg,#3b82f6,#8b5cf6,#a855f7)",
            }}
          />
          <div style={{ display: "flex", fontSize: 26, color: "#6c6c85" }}>
            hellogptai.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
