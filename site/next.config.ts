import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["firebase-admin", "jwks-rsa", "jose"],
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
