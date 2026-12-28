import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Shared social preview for every page that doesn't define its own.
export default function OpengraphImage(): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background:
          "radial-gradient(circle at 85% 15%, rgba(124,58,237,0.55), transparent 55%), radial-gradient(circle at 10% 95%, rgba(6,182,212,0.35), transparent 50%), #0a0f1e",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="86" height="76" viewBox="-108 -95 216 190">
          <path
            fill="#fffaf0"
            d="M-103.20 -84.98Q-108.00 -95.00 -96.89 -95.00L-72.41 -95.00Q-68.00 -95.00 -66.10 -91.02L-23.90 -2.98Q-22.00 1.00 -17.59 1.00L17.59 1.00Q22.00 1.00 23.90 -2.98L66.10 -91.02Q68.00 -95.00 72.41 -95.00L96.89 -95.00Q108.00 -95.00 103.20 -84.98L18.90 91.02Q17.00 95.00 12.59 95.00L-12.59 95.00Q-17.00 95.00 -18.90 91.02Z"
          />
          <path
            fill="#ff9a1f"
            d="M-22.48 5.00Q-22.80 5.00 -22.93 4.70L-33.48 -18.80Q-33.80 -19.50 -33.03 -19.50L33.03 -19.50Q33.80 -19.50 33.48 -18.80L22.93 4.70Q22.80 5.00 22.48 5.00Z"
          />
        </svg>
        <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
          {SITE_NAME}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          Mobil uygulama, web ve QR menü.
        </div>
        <div style={{ fontSize: 32, color: "#a5b4fc" }}>
          Antalya merkezli yazılım stüdyosu · vexloft.com
        </div>
      </div>
    </div>,
    size,
  );
}
