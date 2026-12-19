import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px",
          backgroundColor: "#0c0c0e",
          color: "#f5f4f0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 36, fontWeight: 700, display: "flex" }}>
            <span>sahil</span>
            <span style={{ color: "#ff5e1a" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#a3a098",
              border: "1px solid rgba(255,255,255,0.16)",
              borderRadius: 999,
              padding: "10px 22px",
            }}
          >
            Student · Researcher · Builder
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Curious by nature.
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              background: "linear-gradient(135deg, #ff5e1a, #ff2a85)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Built with rigor.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#a3a098",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
          }}
        >
          <span>Integrated M.Sc. · IIT Madras BS Data Science</span>
          <span>ISI Kolkata · BSERC New Delhi</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
