import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getAllJobs } from "@/lib/jobs";
import { absoluteUrl, PAGE_UPDATED } from "@/lib/site";

/**
 * `lastModified` uses the date each page's content really changed (not the
 * build time), because Google only trusts `lastmod` when it is accurate.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const jobs = getAllJobs();

  const newest = (dates: string[]) => dates.reduce((a, b) => (a > b ? a : b));
  const latestPost = newest(posts.map((p) => p.updated ?? p.date));
  const latestJob = newest(jobs.map((j) => j.dateModified));

  const page = (path: string, lastModified: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified,
    priority,
  });

  return [
    page("/", PAGE_UPDATED["/"], 1),
    page("/survey", PAGE_UPDATED["/survey"], 0.9),
    page("/jobs", newest([PAGE_UPDATED["/jobs"], latestJob]), 0.9),
    page("/ai-proof-jobs", PAGE_UPDATED["/ai-proof-jobs"], 0.9),
    page("/blog", latestPost, 0.7),
    page("/faq", PAGE_UPDATED["/faq"], 0.7),
    page("/about", PAGE_UPDATED["/about"], 0.4),
    page("/privacy", PAGE_UPDATED["/privacy"], 0.2),
    page("/terms", PAGE_UPDATED["/terms"], 0.2),
    ...jobs.map((job) => page(`/jobs/${job.slug}`, job.dateModified, 0.8)),
    ...posts.map((post) => page(`/blog/${post.slug}`, post.updated ?? post.date, 0.6)),
  ];
}
