import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/resort/:path*", destination: "/photos", permanent: false },
      { source: "/floor-plans", destination: "/plans-and-specs", permanent: false },
      { source: "/properties/:slug?", destination: "/plans-and-specs", permanent: false },
      { source: "/projects", destination: "/pricing", permanent: false },
      { source: "/towers", destination: "/pricing", permanent: false },
      { source: "/sell", destination: "/contact#enquiry", permanent: false },
    ];
  },
};

export default nextConfig;
