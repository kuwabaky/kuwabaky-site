import type { MetadataRoute } from "next";

import { appPages } from "@/features/app-pages";
import { site } from "@/shared/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    ...appPages.map(({ slug }) => ({ url: `${site.url}/apps/${slug}/` })),
    { url: `${site.url}/apps/` },
    { url: `${site.url}/privacy/` },
  ];
}
