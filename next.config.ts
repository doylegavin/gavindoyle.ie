import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Old profile URLs are indexed; they must 301, never 404.
    return [
      { source: "/employers", destination: "/professionals", statusCode: 301 },
      { source: "/techies", destination: "/professionals", statusCode: 301 },
      { source: "/investors", destination: "/professionals", statusCode: 301 },
      { source: "/suitors", destination: "/", statusCode: 301 },
      { source: "/about/cv", destination: "/professionals", statusCode: 301 },
    ];
  },
};

export default nextConfig;
