import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root — a stray lockfile exists in the user home dir.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
