import { ImageResponse } from "next/og"

export const alt = "Arlo Steyn - Data & AI Professional"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          padding: "80px 96px",
          background: "linear-gradient(90deg, #0f172a 0%, #1e293b 100%)",
          color: "white",
        }}
      >
        <div style={{ width: 96, height: 8, background: "#0d9488", borderRadius: 4, marginBottom: 40 }} />
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>Arlo Steyn</div>
        <div style={{ fontSize: 52, fontWeight: 600, color: "#5eead4", marginTop: 20 }}>Data &amp; AI Professional</div>
        <div style={{ fontSize: 30, color: "#cbd5e1", marginTop: 36, maxWidth: 900, lineHeight: 1.4 }}>
          I use mathematics, programming, and machine learning to build practical solutions for complex problems.
        </div>
      </div>
    ),
    size,
  )
}
