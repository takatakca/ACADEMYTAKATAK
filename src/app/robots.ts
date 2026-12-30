import type { MetadataRoute } from "next";
import { publicOrigin, privatePaths } from "@/lib/public-pages";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: privatePaths }, sitemap: publicOrigin + "/sitemap.xml" };
}
