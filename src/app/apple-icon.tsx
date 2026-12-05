import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161816",
        }}
      >
        <svg width="128" height="128" viewBox="0 0 32 32">
          <path d="M19.5 7.2 2 3v8.5Z" fill="#CCFF65" />
          <path d="M2 30v-3.5h5V23h5v-3.5h5V30Z" fill="#CCFF65" />
          <path d="M18.6 30 19.8 13h4.4l1.2 17Z" fill="#F5F4EF" />
          <rect x="17.8" y="11" width="8.4" height="2" rx="0.6" fill="#F5F4EF" />
          <rect x="19.8" y="6" width="4.4" height="5" rx="0.5" fill="#CCFF65" />
          <path d="M19.2 6 22 3.2 24.8 6Z" fill="#F5F4EF" />
        </svg>
      </div>
    ),
    size,
  );
}
