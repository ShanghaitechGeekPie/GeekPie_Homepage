import { format } from "date-fns";

export type PostType = "blog" | "event";

export type PostCategory = "tech" | "news" | "recap" | "announcement";

export const POST_CATEGORY_LABELS: Record<PostCategory, string> = {
  tech: "技术分享",
  news: "荣誉报道",
  recap: "活动回顾",
  announcement: "社团动态",
};

export function resolvePostAssetUrl(
  url: string,
  type: string,
  slug: string,
): string {
  const trimmed = url.trim();
  if (
    !trimmed ||
    /^(?:\/|https?:\/\/|data:|mailto:|tel:|#)/i.test(trimmed)
  ) {
    return trimmed;
  }
  const cleaned = trimmed.replace(/^\.\//, "");
  return `/posts/${type}/${slug}/${cleaned}`;
}

export function formatPostDate(
  dateStr: string,
  includeTime: boolean = false,
): string {
  if (!dateStr) return "";
  const trimmed = dateStr.trim();
  const dateOnlyMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmed);
  const parsed = dateOnlyMatch
    ? new Date(
        Number(dateOnlyMatch[1]),
        Number(dateOnlyMatch[2]) - 1,
        Number(dateOnlyMatch[3]),
      )
    : new Date(trimmed);

  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }

  return format(parsed, includeTime ? "yyyy年M月d日 HH:mm" : "yyyy年M月d日");
}
