import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // `scripts/dev-alt.mjs` sets this so a second dev server can run beside the first.
  distDir: process.env.BK_DIST_DIR || ".next",
  // The components lived at /exhibits until Bragkit 2.0. Old links keep working.
  async redirects() {
    return [
      { source: "/exhibits", destination: "/components", permanent: true },
      { source: "/exhibits/:slug", destination: "/components/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
