import { ImageResponse } from "next/og";
import { resolveAvatar } from "@/lib/avatar";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon — Apple requires a raster image, so it's rendered here. */
export default function AppleIcon() {
  const { dataUri } = resolveAvatar();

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
        <img src={dataUri} alt="" width={180} height={180} />
      </div>
    ),
    size,
  );
}
