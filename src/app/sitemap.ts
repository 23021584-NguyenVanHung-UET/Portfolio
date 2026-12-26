import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { vi: site.url, en: `${site.url}/en` };
  const drama = { vi: `${site.url}/projects/dramatool`, en: `${site.url}/en/projects/dramatool` };
  return [
    { url: site.url, alternates: { languages } },
    { url: `${site.url}/en`, alternates: { languages } },
    { url: drama.vi, alternates: { languages: drama } },
    { url: drama.en, alternates: { languages: drama } },
  ];
}
