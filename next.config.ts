import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "static.tvmaze.com" }],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
