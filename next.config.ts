import type { NextConfig } from "next";
import { releaseCommit } from "./src/lib/release";
import { securityHeaders } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  generateBuildId: async () => {
    const source = process.env.SOURCE_COMMIT;
    if (!source) return null;
    const sha = releaseCommit(source);
    if (!sha) throw new Error("SOURCE_COMMIT must be the full lowercase Git commit SHA.");
    return sha;
  },
};
export default nextConfig;
