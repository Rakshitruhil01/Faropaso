import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ogConfig } from "./og-config";

/** Brand text mark and tagline only. Colours mirror the light theme tokens (docs/THEME.md). */
export function renderSocialImage() {
  const { width, height } = ogConfig.size;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#161816", color: "#F5F4EF" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 32 32">
            <path d="M19.5 7.2 2 3v8.5Z" fill="#CCFF65" />
            <path d="M2 30v-3.5h5V23h5v-3.5h5V30Z" fill="#CCFF65" />
            <path d="M18.6 30 19.8 13h4.4l1.2 17Z" fill="#F5F4EF" />
            <rect x="17.8" y="11" width="8.4" height="2" rx="0.6" fill="#F5F4EF" />
            <rect x="19.8" y="6" width="4.4" height="5" rx="0.5" fill="#CCFF65" />
            <path d="M19.2 6 22 3.2 24.8 6Z" fill="#F5F4EF" />
          </svg>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -1 }}>{site.brand.name}</div>
        </div>
        <div style={{ fontSize: 76, lineHeight: 1.1, fontWeight: 600, maxWidth: 980 }}>{site.hero.title}</div>
      </div>
    ),
    { width, height },
  );
}
