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
      // Prices now live on the treatments page; #group fragments survive the redirect.
      { source: "/pricing", destination: "/services", permanent: true },
      { source: "/ru/pricing", destination: "/ru/services", permanent: true },
      { source: "/es/pricing", destination: "/es/services", permanent: true },
    ];
  },
};

export default nextConfig;
