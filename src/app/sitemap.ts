import type { MetadataRoute } from "next";
import { publicOrigin, publicPaths } from "@/lib/public-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths().map(path => ({ url: publicOrigin + path }));
}
