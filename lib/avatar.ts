import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Server-only avatar resolution.
 *
 * Drop a square photo at `public/avatar.png` and every consumer — navbar logo,
 * favicon, Apple touch icon and the OG share card — picks it up automatically.
 * Until then the hand-drawn `public/avatar.svg` is used.
 *
 * Do not import this from a client component; it reads the filesystem.
 */
export interface ResolvedAvatar {
  /** Public URL for <Image>. */
  src: string;
  /** Base64 data URI, required by ImageResponse (Satori cannot fetch files). */
  dataUri: string;
}

/** Narrow filesystem seam so tests don't have to mock `node:fs`. */
export interface AvatarFileSystem {
  exists(path: string): boolean;
  read(path: string): Buffer;
}

const nodeFileSystem: AvatarFileSystem = {
  exists: (path) => existsSync(path),
  read: (path) => readFileSync(path),
};

const CANDIDATES = [
  { file: "avatar.png", mime: "image/png" },
  { file: "avatar.svg", mime: "image/svg+xml" },
] as const;

export function resolveAvatar(
  fileSystem: AvatarFileSystem = nodeFileSystem,
): ResolvedAvatar {
  for (const { file, mime } of CANDIDATES) {
    const path = join(process.cwd(), "public", file);
    if (!fileSystem.exists(path)) continue;

    const base64 = fileSystem.read(path).toString("base64");
    return { src: `/${file}`, dataUri: `data:${mime};base64,${base64}` };
  }

  throw new Error(
    "No avatar found. Add public/avatar.png or restore public/avatar.svg.",
  );
}
