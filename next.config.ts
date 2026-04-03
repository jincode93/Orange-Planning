import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Orange-Planning",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
