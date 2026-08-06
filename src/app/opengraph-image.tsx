import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "URII: Ubandawaki Redemptive Intervention Initiative";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(160deg, #101c3d 0%, #0a0f1c 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 30,
            fontWeight: 700,
            color: "#ffc247",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          URII
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 64,
            fontWeight: 700,
            color: "#f3f6fb",
            lineHeight: 1.15,
            maxWidth: 980,
          }}
        >
          Every language deserves a written word.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 26,
            color: "#a6b1c6",
            maxWidth: 820,
          }}
        >
          Ubandawaki Redemptive Intervention Initiative, Niger State, Nigeria
        </div>
      </div>
    ),
    { ...size }
  );
}
