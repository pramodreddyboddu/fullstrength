import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow local QA via 127.0.0.1 as well as localhost in Next.js 16 dev.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
