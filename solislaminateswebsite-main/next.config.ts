import type { NextConfig } from "next";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:4000";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    viewTransition: true,
    // Build with one worker: shared hosting (Hostinger) limits memory and processes,
    // and a build that starts many workers can be stopped without a log.
    cpus: 1,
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
