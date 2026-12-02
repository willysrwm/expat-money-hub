import type { NextConfig } from "next";

// On Vercel (VERCEL=1), use the standard output so zero-config deployment works.
// Locally / in the sandbox, keep "standalone" for the preview runtime.
const isVercel = process.env.VERCEL === "1";

const nextConfig: NextConfig = {
  ...(isVercel ? {} : { output: "standalone" as const }),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
