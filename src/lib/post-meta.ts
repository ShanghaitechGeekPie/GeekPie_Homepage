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

export function isLocalSlidevSource(slides: string): boolean {
  const trimmed = slides.trim();
  return (
    Boolean(trimmed) &&
    !/^(?:\/|https?:\/\/|data:|mailto:|tel:|#)/i.test(trimmed) &&
    /\.mdx?$/i.test(trimmed)
  );
}

export function resolvePostSlidesUrl(
  slides: string,
  type: string,
  slug: string,
): string {
  const trimmed = slides.trim();
  if (!trimmed) return "";
  if (isLocalSlidevSource(trimmed)) {
    return `/slides/${type}/${slug}/`;
  }
  return resolvePostAssetUrl(trimmed, type, slug);
}

export function resolvePostSlidesSourceUrl(
  slides: string,
  type: string,
  slug: string,
): string | undefined {
  const trimmed = slides.trim();
  if (!isLocalSlidevSource(trimmed)) return undefined;
  return resolvePostAssetUrl(trimmed, type, slug);
}

export function formatEpisodeCode(episode?: number): string | undefined {
  if (typeof episode !== "number" || !Number.isFinite(episode) || episode <= 0) {
    return undefined;
  }
  return `EP.${String(Math.floor(episode)).padStart(2, "0")}`;
}

export interface ParsedGuest {
  raw: string;
  githubId?: string;
  avatarUrl?: string;
  label: string;
}

export function parseGuestEntry(guest: string): ParsedGuest {
  const isTextOnly = guest.startsWith("/");
  const normalized = isTextOnly ? guest.slice(1) : guest;
  const slashIdx = normalized.indexOf("/");
  const githubId =
    !isTextOnly && slashIdx !== -1
      ? normalized.slice(0, slashIdx).trim()
      : !isTextOnly
        ? normalized.trim()
        : undefined;
  return {
    raw: guest,
    githubId: githubId || undefined,
    avatarUrl: githubId ? `https://github.com/${githubId}.png` : undefined,
    label: normalized.replace("/", " / "),
  };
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
