import type { MetadataRoute } from "next"
import { estates } from "@/lib/data"
import { siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/discover", ...estates.map((e) => `/estate/${e.id}`)].map((path) => ({ url: `${siteUrl}${path}` }))
}
