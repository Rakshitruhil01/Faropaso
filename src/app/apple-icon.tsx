import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The stepped F on a lime tile, read from public/brand/logo-f.png. */
export default async function AppleIcon() {
  const png = await readFile(join(process.cwd(), "public", "brand", "logo-f.png"));
  const src = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ccff65",
          
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" height={112} width={Math.round(112 * 0.8)} />
      </div>
    ),
    size,
  );
}