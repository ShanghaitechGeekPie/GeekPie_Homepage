import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  POST_CATEGORY_LABELS,
  formatPostDate,
  resolvePostAssetUrl,
  resolvePostSlidesSourceUrl,
  resolvePostSlidesUrl,
  type PostCategory,
  type PostType,
} from "./post-meta";

export {
  POST_CATEGORY_LABELS,
  formatPostDate,
  resolvePostAssetUrl,
  type PostCategory,
  type PostType,
};

const postsDirectory = path.join(process.cwd(), "src/posts");

export interface PostData {
  slug: string;
  type: PostType;
  title: string;
  date: string;
  content: string;
  tags?: string[];
  category?: PostCategory;
  cover?: string;
  source?: string;
  sourceUrl?: string;
  duration?: "milestone" | "continuous";
  draft?: boolean;
  summary?: string;
  author?: string;
  start?: string;
  end?: string;
  place?: string;
  link?: string;
  guest?: string[];
  series?: string;
  episode?: number;
  slides?: string;
  slidesSource?: string;
  video?: string;
  captions?: string;
  [key: string]: unknown;
}

function normalizePostFrontmatter(
  data: Record<string, unknown>,
  type: PostType,
  slug: string,
) {
  if (data.date instanceof Date) {
    data.date = data.date.toISOString();
  }
  if (data.start instanceof Date) {
    data.start = data.start.toISOString();
  }
  if (data.end instanceof Date) {
    data.end = data.end.toISOString();
  }
  if (Array.isArray(data.tags)) {
    data.tags = data.tags.map((tag) => String(tag));
  }
  if (typeof data.cover === "string" && data.cover.trim()) {
    data.cover = resolvePostAssetUrl(data.cover, type, slug);
  }
  if (typeof data.series === "string") {
    const trimmedSeries = data.series.trim();
    if (trimmedSeries) {
      data.series = trimmedSeries;
    } else {
      delete data.series;
    }
  }
  if (data.episode !== undefined && data.episode !== null && data.episode !== "") {
    const parsedEpisode = Number(data.episode);
    if (!Number.isNaN(parsedEpisode)) {
      data.episode = parsedEpisode;
    } else {
      delete data.episode;
    }
  } else {
    delete data.episode;
  }
  if (typeof data.slides === "string" && data.slides.trim()) {
    const rawSlides = data.slides.trim();
    data.slides = resolvePostSlidesUrl(rawSlides, type, slug);
    const slidesSource = resolvePostSlidesSourceUrl(rawSlides, type, slug);
    if (slidesSource) {
      data.slidesSource = slidesSource;
    }
  } else {
    delete data.slides;
  }
  if (typeof data.video === "string" && data.video.trim()) {
    data.video = resolvePostAssetUrl(data.video, type, slug);
  } else {
    delete data.video;
  }
  if (typeof data.captions === "string" && data.captions.trim()) {
    data.captions = resolvePostAssetUrl(data.captions, type, slug);
  } else {
    delete data.captions;
  }
}

export function getSortedPostsData(type: PostType): PostData[] {
  const dir = path.join(postsDirectory, type);
  if (!fs.existsSync(dir)) {
    return [];
  }
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const allPostsData = entries
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(dir, entry.name, "index.md")))
    .map((entry) => {
      const slug = entry.name;
      const fullPath = path.join(dir, entry.name, "index.md");
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const matterResult = matter(fileContents);
      const data = matterResult.data as Record<string, unknown>;

      normalizePostFrontmatter(data, type, slug);

      return {
        slug,
        type,
        content: matterResult.content,
        ...(data as { title: string; date: string; tags?: string[] }),
      };
    });

  return allPostsData.sort((a, b) => {
    return (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0);
  });
}

export function getAllSortedPosts(): PostData[] {
  const blogs = getSortedPostsData("blog");
  const events = getSortedPostsData("event");
  const allPosts = [...blogs, ...events];

  return allPosts.sort((a, b) => {
    return (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0);
  });
}

export function getSeriesPosts(series: string): PostData[] {
  return getAllSortedPosts()
    .filter((post) => !post.draft && post.series === series)
    .sort((a, b) => {
      const epA = typeof a.episode === "number" ? a.episode : -Infinity;
      const epB = typeof b.episode === "number" ? b.episode : -Infinity;
      if (epA !== epB) return epB - epA;
      return (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0);
    });
}

export function getAllPostIds() {
  const types: PostType[] = ["blog", "event"];
  const paths: { type: string; slug: string }[] = [];

  types.forEach((type) => {
    const dir = path.join(postsDirectory, type);
    if (fs.existsSync(dir)) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      entries.forEach((entry) => {
        if (entry.isDirectory() && fs.existsSync(path.join(dir, entry.name, "index.md"))) {
          paths.push({
            type: type,
            slug: entry.name,
          });
        }
      });
    }
  });
  return paths;
}

export async function getPostData(
  type: PostType,
  slug: string,
): Promise<PostData> {
  const fullPath = path.join(postsDirectory, type, slug, "index.md");
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const matterResult = matter(fileContents);
  const data = matterResult.data as Record<string, unknown>;

  normalizePostFrontmatter(data, type, slug);

  return {
    slug,
    type,
    content: matterResult.content,
    ...(data as { title: string; date: string; tags?: string[] }),
  };
}
