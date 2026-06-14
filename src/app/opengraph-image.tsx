import { ImageResponse } from "next/og";

export const alt = "Barkside Pets — Natural & holistic pet supplies in Fernie, BC";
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
          justifyContent: "space-between",
          padding: "70px",
          background: "linear-gradient(135deg, #12311f 0%, #245c3a 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* mountains */}
        <svg
          width="1200"
          height="320"
          viewBox="0 0 1200 320"
          style={{ position: "absolute", left: 0, bottom: 0, opacity: 0.28 }}
        >
          <path
            d="M0 220 L160 120 L300 200 L460 90 L640 210 L820 110 L1000 210 L1200 120 L1200 320 L0 320 Z"
            fill="#0d2417"
          />
          <path
            d="M0 280 L200 200 L380 270 L560 190 L760 270 L960 200 L1200 280 L1200 320 L0 320 Z"
            fill="#081a10"
          />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 56, height: 56, borderRadius: 12, background: "#5f9150" }} />
            <div style={{ width: 56, height: 56, borderRadius: 12, background: "#3e92b8" }} />
            <div style={{ width: 56, height: 56, borderRadius: 12, background: "#e2811f" }} />
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#9cbf8e",
              letterSpacing: 6,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            Fernie · British Columbia
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, color: "#fbf8f1", fontWeight: 800, lineHeight: 1.05 }}>
            Barkside Pets
          </div>
          <div style={{ fontSize: 40, color: "#f5efe3", marginTop: 14, maxWidth: 900 }}>
            Natural &amp; holistic nutrition and adventure gear for active
            mountain pets.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 16,
            fontSize: 26,
            color: "#9cbf8e",
            fontWeight: 600,
          }}
        >
          <span>Raw</span>
          <span>·</span>
          <span>Freeze-dried</span>
          <span>·</span>
          <span>Whole-food</span>
          <span>·</span>
          <span>Adventure gear</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
