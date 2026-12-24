import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { viewTransition: true },
  async redirects() {
    return [{ source: "/blogs", destination: "/writing", permanent: true }];
  },
};

export default nextConfig;
