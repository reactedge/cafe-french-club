import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/tutor-landing", destination: "/#tutor-finder-title", permanent: true }];
  },
  async rewrites() {
    const vocabularyPort = Number(process.env.VOCABULARY_API_PORT || 8000);
    const puzzlePort = Number(process.env.PUZZLE_API_PORT || 8101);
    const listenIntentPort = Number(process.env.LISTENINTENT_API_PORT || 8035);
    return [
      { source: "/api/puzzle", destination: `http://127.0.0.1:${puzzlePort}/puzzle` },
      { source: "/api/v1/listenintent/evaluate", destination: `http://127.0.0.1:${listenIntentPort}/v1/listenintent/evaluate` },
      { source: "/api/v1/listenintent/journey", destination: `http://127.0.0.1:${listenIntentPort}/v1/listenintent/journey` },
      // The widget accepts a base URL only. Keep the exercise body unchanged.
      {
        source: "/api/journeys/:correlationId/v1/listenintent/evaluate",
        destination: `http://127.0.0.1:${listenIntentPort}/v1/listenintent/evaluate?correlationId=:correlationId`,
      },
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
