"use client";

import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Link } from "next-view-transitions";
import type { PostData } from "@/lib/posts";
import { POST_CATEGORY_LABELS, type PostCategory } from "@/lib/post-meta";
import { PostCard } from "./post-card";
import { toggleVariants } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { ArrowUpRightIcon, FileQuestion, Search, X } from "lucide-react";

function PostListWithFilterContent({
  allPosts,
  allTags,
  type,
}: {
  allPosts: PostData[];
  allTags: string[];
  type: string;
}) {
  const searchParams = useSearchParams();
  const activeTags = searchParams.getAll("tag");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<PostCategory | "all">("all");

  const availableCategories = useMemo(() => {
    const present = new Set<PostCategory>();
    for (const post of allPosts) {
      if (post.category && post.category in POST_CATEGORY_LABELS) {
        present.add(post.category);
      }
    }
    return (Object.keys(POST_CATEGORY_LABELS) as PostCategory[]).filter((c) =>
      present.has(c),
    );
  }, [allPosts]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allPosts.filter((post) => {
      if (
        activeTags.length > 0 &&
        !activeTags.every((t) => post.tags?.includes(t))
      ) {
        return false;
      }

      if (selectedCategory !== "all" && post.category !== selectedCategory) {
        return false;
      }

      if (!query) return true;

      const haystack = [
        post.title,
        post.summary,
        post.author,
        post.source,
        ...(post.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [allPosts, activeTags, selectedCategory, searchQuery]);

  const hasActiveFilters =
    activeTags.length > 0 || selectedCategory !== "all" || searchQuery.trim() !== "";

  const clearLocalFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">
        {type === "event" ? "极客活动" : "极客日志"}
      </h1>

      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索标题、摘要、标签、作者或来源…"
            aria-label="搜索文章"
            className="flex h-10 w-full rounded-lg border border-input bg-background py-2 pr-9 pl-9 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="清空搜索词"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {availableCategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              分类：
            </span>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                toggleVariants({ variant: "outline", size: "sm" }),
                "rounded-xl px-3 transition-colors",
                selectedCategory === "all"
                  ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              全部
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) => (prev === cat ? "all" : cat))
                }
                className={cn(
                  toggleVariants({ variant: "outline", size: "sm" }),
                  "rounded-xl px-3 transition-colors",
                  selectedCategory === cat
                    ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {POST_CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        )}

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              标签：
            </span>
            {allTags.map((t) => {
              const isActive = activeTags.includes(t);
              const nextTags = isActive
                ? activeTags.filter((at) => at !== t)
                : [...activeTags, t];

              const newParams = new URLSearchParams();
              nextTags.forEach((nt) => newParams.append("tag", nt));
              const href =
                nextTags.length > 0
                  ? `/posts/${type}/?${newParams.toString()}`
                  : `/posts/${type}/`;

              return (
                <Link
                  key={t}
                  href={href}
                  prefetch={false}
                  className={cn(
                    toggleVariants({ variant: "outline", size: "sm" }),
                    "rounded-xl border px-3 transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  #{t}
                </Link>
              );
            })}
            {hasActiveFilters &&
              (activeTags.length > 0 ? (
                <Link
                  href={`/posts/${type}/`}
                  onClick={clearLocalFilters}
                  className="ml-2 flex items-center text-xs text-muted-foreground hover:text-foreground"
                >
                  重置筛选
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={clearLocalFilters}
                  className="ml-2 flex items-center text-xs text-muted-foreground hover:text-foreground"
                >
                  重置筛选
                </button>
              ))}
          </div>
        )}
      </div>

      <div className="grid gap-6">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard key={`${post.type}-${post.slug}`} post={post} />
          ))
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileQuestion />
              </EmptyMedia>
              <EmptyTitle>暂无匹配文章</EmptyTitle>
              <EmptyDescription>
                当前搜索或筛选条件下没有找到相关文章。
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              {activeTags.length > 0 ? (
                <Button
                  variant="link"
                  asChild
                  className="text-muted-foreground"
                  size="sm"
                >
                  <Link href={`/posts/${type}/`} onClick={clearLocalFilters}>
                    重置筛选 <ArrowUpRightIcon />
                  </Link>
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="link"
                  onClick={clearLocalFilters}
                  className="text-muted-foreground"
                  size="sm"
                >
                  重置筛选 <ArrowUpRightIcon />
                </Button>
              )}
            </EmptyContent>
          </Empty>
        )}
      </div>
    </div>
  );
}

export function PostListWithFilter(props: {
  allPosts: PostData[];
  allTags: string[];
  type: string;
}) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto max-w-4xl px-4 py-12">加载中…</div>
      }
    >
      <PostListWithFilterContent {...props} />
    </Suspense>
  );
}
