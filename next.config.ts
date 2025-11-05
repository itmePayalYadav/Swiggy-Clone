import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["media-assets.swiggy.com"], 
  },
};

export default nextConfig;
