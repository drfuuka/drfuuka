import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/profile";
import { caseStudies } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map(({ id }) => ({
      url: `${siteUrl}/work/${id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
