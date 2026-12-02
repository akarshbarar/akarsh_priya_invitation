import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/akarsh-priya-engagement",
  assetPrefix: "/akarsh-priya-engagement/",

  images: {
    unoptimized: true,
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