import type { NextConfig } from "next";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:4000";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    viewTransition: true,
  },
  /* API calls go through the src/app/api/proxy route handler */

  // Uploaded files (product images, 360 images, brochures) are stored on our own
  // backend server and served at /uploads. Pass those requests through so they load
  // from the same address as the website.
  async rewrites() {
    return [
      {
        source: "/uploads/:path*",
        destination: `${BACKEND_URL}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
