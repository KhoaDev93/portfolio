import { ImageResponse } from "next/og";
import { resolveAvatar } from "@/lib/avatar";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Browser tab icon, generated from the resolved avatar. */
export default function Icon() {
  const { dataUri } = resolveAvatar();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#05060a",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUri} alt="" width={64} height={64} />
      </div>
    ),
    size,
  );
}
