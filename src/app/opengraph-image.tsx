import { ImageResponse } from "next/og";

export const alt =
  "MyDevice — Utilitas Windows Ringan, Pembersih & Monitor Sistem (Rust & Tauri v2)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const SPEC_CHIPS = [
  { label: "Rust + Tauri v2", bg: "#a5f3fc" },
  { label: "~4 MB Installer", bg: "#fed7aa" },
  { label: "~18 MB RAM", bg: "#bbf7d0" },
  { label: "0.1–0.3% CPU", bg: "#fef08a" },
  { label: "BLAKE3 Engine", bg: "#ddd6fe" },
  { label: "0% Telemetri", bg: "#fecdd3" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fdfaf4",
          backgroundImage:
            "radial-gradient(rgba(24, 24, 27, 0.14) 2px, transparent 2px)",
          backgroundSize: "28px 28px",
          padding: "44px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#ffffff",
            border: "5px solid #18181b",
            borderRadius: "28px",
            boxShadow: "12px 12px 0px #18181b",
            padding: "44px 52px",
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <div
                style={{
                  width: "68px",
                  height: "68px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#18181b",
                  border: "3px solid #18181b",
                  borderRadius: "16px",
                  boxShadow: "4px 4px 0px #faae2b",
                }}
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 2L4 5.5V11.5C4 16.5 7.4 20.8 12 22C16.6 20.8 20 16.5 20 11.5V5.5L12 2Z"
                    fill="#faae2b"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.5 12.2L10.8 14.5L15.8 9.5"
                    stroke="#18181b"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    color: "#18181b",
                    letterSpacing: "-0.02em",
                  }}
                >
                  MyDevice
                </span>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#52525b",
                  }}
                >
                  Rust & Tauri v2 · Windows 10/11 x64
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#faae2b",
                border: "3px solid #18181b",
                borderRadius: "999px",
                boxShadow: "4px 4px 0px #18181b",
                padding: "10px 22px",
                fontSize: "19px",
                fontWeight: 900,
                color: "#18181b",
              }}
            >
              mydevice.mosyahi.my.id
            </div>
          </div>

          {/* Main Headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                backgroundColor: "#82e4d8",
                border: "3px solid #18181b",
                borderRadius: "999px",
                padding: "8px 18px",
                fontSize: "18px",
                fontWeight: 800,
                color: "#18181b",
              }}
            >
              100% Gratis · MIT Open Source · 0% Telemetri
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "54px",
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#18181b",
              }}
            >
              <span>MyDevice — Utilitas Windows</span>
              <span>Ringan & Lokal</span>
            </div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "#52525b",
                maxWidth: "920px",
              }}
            >
              System Monitor, Safe & Dev Cleaner, Visual Treemap & Privacy Tweaker
            </div>
          </div>

          {/* 6 Pastel Spec Chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",
            }}
          >
            {SPEC_CHIPS.map((chip) => (
              <div
                key={chip.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: chip.bg,
                  border: "3px solid #18181b",
                  borderRadius: "12px",
                  boxShadow: "3px 3px 0px #18181b",
                  padding: "10px 18px",
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#18181b",
                }}
              >
                {chip.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
