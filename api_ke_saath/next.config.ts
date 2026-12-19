import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // sharp is a native module — keep it external to the server bundle.
  serverExternalPackages: ["sharp"],
  experimental: {
    // Media uploads are batched, but individual wedding files can be large.
    serverActions: { bodySizeLimit: "64mb" },
  },
};

export default nextConfig;
