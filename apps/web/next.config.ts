import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // `scripts/dev-alt.mjs` sets this so a second dev server can run beside the first.
  distDir: process.env.BK_DIST_DIR || ".next",
  // Plain safety headers for every page: no guessing file types, no framing by other sites, the
  // address sent to other sites only as the bare domain, and no camera, microphone or location.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // The components lived at /exhibits until Bragkit 2.0. Old links keep working.
  async redirects() {
    return [
      { source: "/exhibits", destination: "/components", permanent: true },
      { source: "/exhibits/:slug", destination: "/components/:slug", permanent: true },
      // Bragkit 3.0 regrouped the categories (V3-PLAN.md). Old category pages go to the new ones.
      { source: "/components/progress", destination: "/components/data", permanent: true },
      { source: "/components/travel", destination: "/components/events", permanent: true },
      { source: "/components/messages", destination: "/components/status", permanent: true },
      // The quality pass (QUALITY-LOG.md) merged or retired some components. Their pages go to the one that does the job.
      { source: "/components/vending-machine", destination: "/components/menu-board", permanent: true },
      { source: "/components/luggage-tag", destination: "/components/boarding-pass", permanent: true },
      { source: "/components/rating-knob", destination: "/components/star-stickers", permanent: true },
      { source: "/components/cassette", destination: "/components/record-player", permanent: true },
      { source: "/components/kettle", destination: "/components/hourglass", permanent: true },
      { source: "/components/sticky-note", destination: "/components/paper-plane", permanent: true },
      // The cleanup round (CLEANUP.md) removed these pages. Old links go to the nearest page.
      { source: "/build", destination: "/", permanent: true },
      { source: "/theming", destination: "/components", permanent: true },
      { source: "/docs", destination: "/components", permanent: true },
      { source: "/docs/:path*", destination: "/components", permanent: true },
    ];
  },
};

export default nextConfig;
