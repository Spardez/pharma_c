import { getData } from "./api";
import { staticBlogs, BlogItem } from "@/data/staticBlogs";

export interface UnifiedBlog {
  id: string;
  slug: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  primaryKeyword?: string;
  keywords?: string[];
  dateOfPosting: string;
  readTime: string;
  image: string;
  imageAlt?: string;
  writerName?: string;
  writerRole?: string;
  writerImage?: string;
  content: string;
  faqs?: { question: string; answer: string }[];
  internalLinks?: string[];
}

export async function getAllBlogs(options?: { limit?: number }): Promise<UnifiedBlog[]> {
  const combinedMap = new Map<string, UnifiedBlog>();

  // 1. Add static blogs first
  for (const b of staticBlogs) {
    combinedMap.set(b.slug, {
      ...b,
    });
  }

  // 2. Fetch API blogs and merge
  try {
    const response = await getData("/blog/weblist");
    if (response?.status && Array.isArray(response.data)) {
      for (const apiBlog of response.data) {
        if (!combinedMap.has(apiBlog.slug)) {
          combinedMap.set(apiBlog.slug, {
            id: apiBlog.id || apiBlog.slug,
            slug: apiBlog.slug,
            title: apiBlog.title,
            seoTitle: `${apiBlog.title} | Pharm C`,
            metaDescription: apiBlog.content?.slice(0, 160) || apiBlog.title,
            keywords: apiBlog.keywords || [],
            dateOfPosting: apiBlog.dateOfPosting || new Date().toISOString(),
            readTime: apiBlog.readTime || "5 min read",
            image: apiBlog.image || "/blog/bloghero.webp",
            writerName: apiBlog.writerName || "Pharm C Editorial",
            writerImage: apiBlog.writerImage,
            content: apiBlog.content || "",
          });
        }
      }
    }
  } catch (err) {
    console.error("Warning: Failed to fetch API blogs, using local blogs:", err);
  }

  // Sort descending by dateOfPosting
  const sorted = Array.from(combinedMap.values()).sort(
    (a, b) => new Date(b.dateOfPosting).getTime() - new Date(a.dateOfPosting).getTime()
  );

  if (options?.limit && options.limit > 0) {
    return sorted.slice(0, options.limit);
  }

  return sorted;
}

export async function getBlogBySlug(rawSlug: string): Promise<UnifiedBlog | null> {
  const slug = decodeURIComponent(rawSlug).replace(/^\/blogs\//, "").replace(/\/$/, "");

  // 1. Check local static blogs first
  const staticMatch = staticBlogs.find((b) => b.slug === slug);
  if (staticMatch) {
    return staticMatch;
  }

  // 2. Fetch from backend API
  try {
    const response = await getData(`/blog/web/${slug}`);
    if (response?.status && response.data) {
      const data = response.data;
      return {
        id: data.id || data.slug,
        slug: data.slug,
        title: data.title,
        seoTitle: data.seoTitle || `${data.title} | Pharm C`,
        metaDescription: data.metaDescription || data.content?.slice(0, 160) || data.title,
        keywords: data.keywords || [],
        dateOfPosting: data.dateOfPosting || new Date().toISOString(),
        readTime: data.readTime || "5 min read",
        image: data.image || "/blog/bloghero.webp",
        imageAlt: data.imageAlt || data.title,
        writerName: data.writerName || "Pharm C Editorial",
        writerRole: data.writerRole,
        writerImage: data.writerImage,
        content: data.content || "",
      };
    }
  } catch (err) {
    console.error(`Failed to fetch blog with slug "${slug}":`, err);
  }

  return null;
}

export async function getRecentBlogs(excludeSlug: string, limit: number = 3): Promise<UnifiedBlog[]> {
  const all = await getAllBlogs();
  const cleanExclude = decodeURIComponent(excludeSlug).replace(/^\/blogs\//, "").replace(/\/$/, "");
  return all.filter((b) => b.slug !== cleanExclude).slice(0, limit);
}
