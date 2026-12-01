import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      { source: "/location", destination: "/contact", permanent: true },
      { source: "/ru/location", destination: "/ru/contact", permanent: true },
      { source: "/es/location", destination: "/es/contact", permanent: true },
    ];
  },
};

export default nextConfig;
