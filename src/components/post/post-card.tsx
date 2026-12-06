import { Link } from "next-view-transitions";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import type { PostData } from "@/lib/posts";
import {
  POST_CATEGORY_LABELS,
  formatEpisodeCode,
  formatPostDate,
} from "@/lib/post-meta";
import { getDescription } from "@/lib/utils";
import { TagsList } from "./tags";
import { LoadingButton } from "../ui/loading-button";

export function PostCard({ post }: { post: PostData }) {
  const categoryLabel = post.category
    ? POST_CATEGORY_LABELS[post.category]
    : undefined;
  const typeLabel = post.type === "event" ? "活动" : "博客";
  const episodeCode = formatEpisodeCode(post.episode);

  return (
    <Card
      className={`flex h-full flex-col ${
        post.cover ? "overflow-hidden pt-0" : ""
      }`}
    >
      {post.cover && (
        <Link
          href={`/posts/${post.type}/${post.slug}`}
          className="block aspect-[16/9] w-full overflow-hidden border-b"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover}
            alt={post.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </Link>
      )}
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="rounded-full border bg-secondary/70 px-2.5 py-0.5 font-medium text-secondary-foreground">
                {typeLabel}
              </span>
              {post.series === "pie-talk" && (
                <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-semibold text-primary">
                  Pie Talk{episodeCode ? ` · ${episodeCode}` : ""}
                </span>
              )}
              {categoryLabel && (
                <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-medium text-primary">
                  {categoryLabel}
                </span>
              )}
              {post.draft && (
                <span className="rounded-full border border-yellow-300 bg-yellow-100 px-2.5 py-0.5 font-medium text-yellow-800 dark:border-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                  草稿
                </span>
              )}
            </div>
            <CardTitle className="text-2xl leading-snug">
              <Link
                href={`/posts/${post.type}/${post.slug}`}
                className="hover:underline"
              >
                {post.title}
              </Link>
            </CardTitle>
            <CardDescription className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{formatPostDate(post.date)}</span>
              {post.author && <span>· {post.author}</span>}
              {post.source && <span>· 来源：{post.source}</span>}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">
          {getDescription(post.content, post.summary, 150)}
        </p>
        <TagsList tags={post.tags || []} type={post.type} />
      </CardContent>
      <CardFooter>
        <LoadingButton asChild variant="outline" longLoadText="加载中…">
          <Link href={`/posts/${post.type}/${post.slug}`}>阅读全文</Link>
        </LoadingButton>
      </CardFooter>
    </Card>
  );
}
