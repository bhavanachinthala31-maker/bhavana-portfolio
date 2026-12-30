import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = {
  width: 96,
  height: 96,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "24px",
          background: "linear-gradient(135deg, #10B981 0%, #06B6D4 100%)",
          color: "#070B10",
          fontSize: 42,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        {profile.initials}
      </div>
    ),
    {
      ...size,
    }
  );
}
