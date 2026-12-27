import { ImageResponse } from "next/og";

/* Social share image generated from code: Comfortify wordmark on the
   footer's dark background, so it stays readable on light previews. */
export const alt = "Comfortify — Sofa, Bed, Recliner & High-Back Chair Specialists in Gurugram, Delhi NCR";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#332D27",
          color: "#F4F0E8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 110, letterSpacing: 2 }}>Comfortify</div>
        <div
          style={{
            marginTop: 28,
            fontSize: 34,
            color: "#D6CCBE",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Sofa, Bed, Recliner &amp; High-Back Chair Specialists
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 30,
            color: "#9B795B",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Gurugram · Delhi NCR · +91 63985 55038
        </div>
      </div>
    ),
    { ...size }
  );
}
