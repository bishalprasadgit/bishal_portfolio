import { ImageResponse } from "next/og";

import { getProfile } from "@/lib/content";

/**
 * Generated share card (LinkedIn, WhatsApp, X, Slack previews).
 * Built at deploy time from content, so it never goes out of date.
 */
export const alt = "Bishal Prasad — Software Development Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const profile = getProfile();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0b0d10",
          color: "#e6e8eb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#4ade80", fontFamily: "monospace" }}>~/bishal</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
            {profile.firstName} {profile.lastName}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 34, color: "#9aa3ad", maxWidth: 950 }}>
            {profile.tagline}
          </div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {profile.focusAreas.map((area) => (
            <div
              key={area}
              style={{
                display: "flex",
                padding: "8px 18px",
                border: "1px solid #262b33",
                borderRadius: 10,
                fontSize: 22,
                color: "#9aa3ad",
                fontFamily: "monospace",
              }}
            >
              {area}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
