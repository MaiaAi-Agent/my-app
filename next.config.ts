import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/claude-code-start",
        destination: "/claude-code-start.html",
      },
      {
        source: "/paid-mini-ai-automator-1",
        destination: "/paid-mini-ai-automator-1.html",
      },
      {
        source: "/paid-mini-ai-automator-2",
        destination: "/paid-mini-ai-automator-2.html",
      },
      {
        source: "/paid-mini-ai-automator-3",
        destination: "/paid-mini-ai-automator-3.html",
      },
    ];
  },
};

export default nextConfig;
