import type { MetadataRoute } from "next";

import { getData } from "@/lib/api";
import { staticBlogs } from "@/data/staticBlogs";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.pharmc.ae";

const staticRoutes: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about/aboutus", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/team", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "monthly", priority: 0.8 },
  { path: "/health-check/bmi-calculator", changeFrequency: "yearly", priority: 0.8 },
  { path: "/branches", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.8 },
  { path: "/people-&-culture", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.8 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.8 },
];

async function fetchSlugs(endpoint: string, prefix: string, priority: number): Promise<MetadataRoute.Sitemap> {
  try {
    const response = await getData(endpoint);
    if (!response?.status || !Array.isArray(response.data)) return [];
    return response.data
      .filter((item: any) => item?.slug)
      .map((item: any) => ({
        url: `${SITE_URL}${prefix}/${item.slug}`,
        lastModified: item.updatedAt || item.createdAt ? new Date(item.updatedAt || item.createdAt) : new Date(),
        changeFrequency: "monthly" as const,
        priority,
      }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = staticRoutes.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const staticBlogUrls: MetadataRoute.Sitemap = staticBlogs.map((item) => ({
    url: `${SITE_URL}/blogs/${item.slug}`,
    lastModified: new Date(item.dateOfPosting),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogs = await fetchSlugs("/blog/weblist", "/blogs", 0.6);
  const dynamicBlogs = blogs.filter((b) => !staticBlogUrls.some((sb) => sb.url === b.url));

  return [...pages, ...staticBlogUrls, ...dynamicBlogs];
}
