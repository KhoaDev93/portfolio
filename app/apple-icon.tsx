import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon — Apple requires a raster image, so it's rendered here. */
export default function AppleIcon() {
  const avatar = readFileSync(join(process.cwd(), "public", "avatar.svg"));
  const avatarSrc = `data:image/svg+xml;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#05060a",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatarSrc} alt="" width={180} height={180} />
      </div>
    ),
    size,
  );
}
