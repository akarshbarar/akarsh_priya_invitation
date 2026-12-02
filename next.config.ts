import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/akarsh_priya_invitation",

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