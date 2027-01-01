import type { NextConfig } from "next";
import { releaseCommit } from "./src/lib/release";
import { headerRules } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  headers: async () => headerRules,
  generateBuildId: async () => {
    const source = process.env.SOURCE_COMMIT;
    if (!source) return null;
    const sha = releaseCommit(source);
    if (!sha) throw new Error("SOURCE_COMMIT must be the full lowercase Git commit SHA.");
    return sha;
  },
};
export default nextConfig;
