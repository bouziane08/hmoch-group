import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0b2d45", color: "white" }}>
        <div style={{ fontSize: 100 }}>HMOCH GROUP</div>
        <div style={{ fontSize: 40, color: "#f2b134" }}>Building secure technology for the future.</div>
      </div>
    ),
    size,
  );
}
