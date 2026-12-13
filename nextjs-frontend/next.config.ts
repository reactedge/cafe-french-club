import type { NextConfig } from "next";
import path from "node:path";

process.env.STORE_NAME ||= "frenchtutor";

export default async function nextConfig(): Promise<NextConfig> {
  const { default: widgetAliases } = await import("@reactedge/nextjs-adapter/widget-loaders");
  return {
    experimental: {
      agentFeedback: true,
    },
    turbopack: {
      root: path.resolve(process.cwd(), ".."),
      resolveAlias: {
        ...widgetAliases(),
        "@reactedge/browser-widget": "./src/lib/browser-widget.js",
      },
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
    images: {
      remotePatterns: [
        {
          protocol: "https",
          hostname: "www.reactedge.net",
          pathname:
            "/wp-content/themes/digitalrisedorset/images/**",
        },
      ],
    },
  };
}
