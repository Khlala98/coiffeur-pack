import type { MetadataRoute } from "next";
import { getAllSalons } from "@/lib/reader";

const BASE_URL = "https://studiokt.fr";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const salons = await getAllSalons();

  const entries: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  for (const client of salons) {
    entries.push({
      url: `${BASE_URL}/${client.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    });

    if (client.blog.length > 0) {
      entries.push({
        url: `${BASE_URL}/${client.slug}/blog`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });

      for (const article of client.blog) {
        entries.push({
          url: `${BASE_URL}/${client.slug}/blog/${article.id}`,
          lastModified: new Date(article.date),
          changeFrequency: "monthly",
          priority: 0.6,
        });
      }
    }
  }

  return entries;
}
