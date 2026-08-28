import type { MetadataRoute } from "next";
import { getArticles, getProjects } from "@/lib/api";
import { site } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([getProjects(), getArticles()]);

  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    {
      url: `${site.url}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...articles.map((article) => ({
      url: `${site.url}/blog/${article.slug}`,
      lastModified: new Date(article.published_at),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
