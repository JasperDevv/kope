import type { MetadataRoute } from "next";

import { getAllBlogPosts, getAllCaseStudies } from "@/lib/content";
import { STATIC_MARKETING_ROUTES, absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, studies] = await Promise.all([
    getAllBlogPosts(),
    getAllCaseStudies(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_MARKETING_ROUTES.filter(
    (route) => route !== "/404",
  ).map((route) => ({
      url: absoluteUrl(route),
      changeFrequency: route === "/" ? "weekly" : "monthly",
      priority: route === "/" ? 1 : 0.7,
    }));

  const blogEntries = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.updatedAt || post.publishedAt || post.date || undefined,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseStudyEntries = studies.map((study) => ({
    url: absoluteUrl(`/case-studies/${study.slug}`),
    lastModified: study.updatedAt || study.publishedAt || study.date || undefined,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    {
      url: absoluteUrl("/blog"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: absoluteUrl("/case-studies"),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...blogEntries,
    ...caseStudyEntries,
  ];
}
