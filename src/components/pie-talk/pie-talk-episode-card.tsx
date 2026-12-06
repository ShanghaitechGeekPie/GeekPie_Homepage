import { Link } from "next-view-transitions";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  FileCode2,
  MapPin,
  PlayCircle,
  Presentation,
} from "lucide-react";
import type { PostData } from "@/lib/posts";
import {
  formatEpisodeCode,
  formatPostDate,
  parseGuestEntry,
} from "@/lib/post-meta";
import { getDescription } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TagsList } from "@/components/post/tags";

interface PieTalkEpisodeCardProps {
  post: PostData;
  variant?: "featured" | "compact";
  showSeriesLink?: boolean;
  seriesCount?: number;
}

export function PieTalkEpisodeCard({
  post,
  variant = "featured",
  showSeriesLink = false,
  seriesCount,
}: PieTalkEpisodeCardProps) {
  const postHref = `/posts/${post.type}/${post.slug}`;
  const episodeCode = formatEpisodeCode(post.episode);
  const speakers = (post.guest || [])
    .map(parseGuestEntry)
    .filter((guest) => !guest.raw.startsWith("ShanghaitechGeekPie/"));
  const displayGuests =
    speakers.length > 0 ? speakers : (post.guest || []).map(parseGuestEntry);

  const isFeatured = variant === "featured";
  const primaryActionLabel = post.video
    ? "观看录屏与 Slides"
    : post.slides
      ? "查看详情与在线 Slides"
      : "阅读活动回顾";

  return (
    <article
      className={`group overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-md ${
        isFeatured ? "grid grid-cols-1 lg:grid-cols-12" : "flex h-full flex-col"
      }`}
    >
      {post.cover && (
        <Link
          href={postHref}
          className={`relative block overflow-hidden bg-muted ${
            isFeatured
              ? "aspect-[16/9] border-b lg:col-span-5 lg:aspect-auto lg:min-h-[280px] lg:border-r lg:border-b-0"
              : "aspect-[16/9] w-full border-b"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover}
            alt={post.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {episodeCode && (
            <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-zinc-950/80 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
              {episodeCode}
            </span>
          )}
        </Link>
      )}

      <div
        className={`flex flex-1 flex-col justify-between gap-5 p-6 ${
          isFeatured ? "sm:p-8 lg:col-span-7" : ""
        }`}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
              Pie Talk{episodeCode ? ` · ${episodeCode}` : ""}
            </span>
            {post.video && (
              <span className="inline-flex items-center gap-1 rounded-full border bg-secondary/70 px-2.5 py-0.5 font-medium text-secondary-foreground">
                <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                含全程录屏
              </span>
            )}
            {post.slides && (
              <span className="inline-flex items-center gap-1 rounded-full border bg-secondary/70 px-2.5 py-0.5 font-medium text-secondary-foreground">
                <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                交互式 Slides
              </span>
            )}
          </div>

          <h3
            className={`font-bold tracking-tight ${
              isFeatured ? "text-2xl sm:text-3xl" : "text-xl leading-snug"
            }`}
          >
            <Link href={postHref} className="hover:underline">
              {post.title}
            </Link>
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {formatPostDate(post.date)}
            </span>
            {post.place && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {post.place}
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {getDescription(post.content, post.summary, isFeatured ? 180 : 120)}
          </p>

          {displayGuests.length > 0 && (
            <ul className="flex flex-wrap items-center gap-2 pt-1">
              {displayGuests.map((guest) => (
                <li
                  key={guest.raw}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground sm:text-sm"
                >
                  {guest.avatarUrl && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={guest.avatarUrl}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      decoding="async"
                      className="h-5 w-5 rounded-full"
                    />
                  )}
                  <span>{guest.label}</span>
                </li>
              ))}
            </ul>
          )}

          {!showSeriesLink && post.tags && post.tags.length > 0 && (
            <div className="pt-1">
              <TagsList tags={post.tags} type={post.type} />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button asChild className="[@media(pointer:coarse)]:min-h-11">
            <Link href={postHref}>
              {primaryActionLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>

          {post.slides && (
            <Button
              asChild
              variant="outline"
              className="[@media(pointer:coarse)]:min-h-11"
            >
              <a href={post.slides} target="_blank" rel="noopener noreferrer">
                全屏浏览 Slides
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          )}

          {!showSeriesLink && post.slidesSource && (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground [@media(pointer:coarse)]:min-h-11"
            >
              <a
                href={post.slidesSource}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileCode2 className="h-4 w-4" aria-hidden="true" />
                slides.md 源码
              </a>
            </Button>
          )}

          {showSeriesLink && (
            <Button
              asChild
              variant="secondary"
              className="group/all [@media(pointer:coarse)]:min-h-11"
            >
              <Link href="/pie-talk">
                全部 Pie Talk{typeof seriesCount === "number" ? `（${seriesCount}）` : ""}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover/all:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
