import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data/site";

// The site is a single-page app: all sections (calculator, guides, trust,
// newsletter) live on the homepage. Individual guides are hash-based views
// (#/guide/slug), which search engines treat as part of this one URL.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
