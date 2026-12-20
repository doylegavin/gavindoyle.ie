import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /dev/photos is a local-only picker that reads public/images from disk.
  // Keep those images out of its deployed function, or Vercel rejects the
  // build (the bundle hits ~800MB). The page 404s in production anyway.
  outputFileTracingExcludes: {
    "/dev/photos": ["./public/**/*"],
  },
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
