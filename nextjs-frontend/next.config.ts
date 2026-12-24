import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/tutor-landing", destination: "/#tutor-finder-title", permanent: true }];
  },
  async rewrites() {
    const vocabularyPort = Number(process.env.VOCABULARY_API_PORT || 8000);
    const puzzlePort = Number(process.env.PUZZLE_API_PORT || 8101);
    return [
      { source: "/api/puzzle", destination: `http://127.0.0.1:${puzzlePort}/puzzle` },
      ...["word-route-per-level", "word-route-multi-levels"].map((route) => ({
        source: `/api/${route}`,
        destination: `http://127.0.0.1:${vocabularyPort}/${route}`,
      })),
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
