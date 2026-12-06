import { getSortedPostsData } from "@/lib/posts";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://geekpie.club"
).replace(/\/$/, "");

function parseDateOrNow(dateStr: string): Date {
  const ts = Date.parse(dateStr);
  return Number.isNaN(ts) ? new Date() : new Date(ts);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const events = getSortedPostsData("event").filter((post) => !post.draft);
  const blogs = getSortedPostsData("blog").filter((post) => !post.draft);

  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/calendar/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/members/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/posts/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/pie-talk/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/posts/blog/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/posts/event/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...events.map((post) => ({
      url: `${siteUrl}/posts/${post.type}/${post.slug}/`,
      lastModified: parseDateOrNow(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogs.map((post) => ({
      url: `${siteUrl}/posts/${post.type}/${post.slug}/`,
      lastModified: parseDateOrNow(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
