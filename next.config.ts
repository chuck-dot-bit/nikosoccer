import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  distDir: "dist",
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
