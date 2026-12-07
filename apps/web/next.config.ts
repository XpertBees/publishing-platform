import path from "path";
import { loadEnvConfig } from "@next/env";
import type { NextConfig } from "next";

// The monorepo keeps a single .env at the repository root. Next only reads
// env files from its own directory, so load the root one explicitly.
// Values already in the environment (Docker, CI) are never overridden.
loadEnvConfig(path.resolve(__dirname, "../.."), process.env.NODE_ENV !== "production");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
  },
  // Lets Docker copy a self-contained server (see Dockerfile.web).
  output: process.env.NEXT_OUTPUT_STANDALONE === "true" ? "standalone" : undefined,
  outputFileTracingRoot: path.resolve(__dirname, "../.."),
  transpilePackages: ["@daily-pulse/shared"],
};

export default nextConfig;
