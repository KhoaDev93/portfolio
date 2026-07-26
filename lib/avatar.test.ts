import { describe, expect, it } from "vitest";
import { resolveAvatar, type AvatarFileSystem } from "./avatar";

/** In-memory filesystem exposing only the given file names. */
function fakeFileSystem(present: readonly string[]): AvatarFileSystem {
  return {
    exists: (path) => present.some((file) => path.endsWith(file)),
    read: () => Buffer.from("<stub>"),
  };
}

describe("resolveAvatar", () => {
  it("prefers a real photo at public/avatar.png", () => {
    const avatar = resolveAvatar(
      fakeFileSystem(["avatar.png", "avatar.svg"]),
    );

    expect(avatar.src).toBe("/avatar.png");
    expect(avatar.dataUri).toMatch(/^data:image\/png;base64,/);
  });

  it("falls back to the drawn SVG when no photo exists", () => {
    const avatar = resolveAvatar(fakeFileSystem(["avatar.svg"]));

    expect(avatar.src).toBe("/avatar.svg");
    expect(avatar.dataUri).toMatch(/^data:image\/svg\+xml;base64,/);
  });

  it("base64-encodes the file contents for ImageResponse", () => {
    const { dataUri } = resolveAvatar(fakeFileSystem(["avatar.svg"]));

    const encoded = dataUri.split(",")[1];
    expect(Buffer.from(encoded, "base64").toString()).toBe("<stub>");
  });

  it("fails loudly when no avatar is available", () => {
    expect(() => resolveAvatar(fakeFileSystem([]))).toThrow(/No avatar found/);
  });

  it("reads from the public directory", () => {
    const seen: string[] = [];
    resolveAvatar({
      exists: (path) => {
        seen.push(path);
        return path.endsWith("avatar.svg");
      },
      read: () => Buffer.from("<stub>"),
    });

    expect(seen[0]).toMatch(/public[\\/]avatar\.png$/);
    expect(seen[1]).toMatch(/public[\\/]avatar\.svg$/);
  });

  it("resolves against the real filesystem by default", () => {
    // The repo ships public/avatar.svg, so the default path must succeed.
    expect(resolveAvatar().src).toMatch(/^\/avatar\.(png|svg)$/);
  });
});
