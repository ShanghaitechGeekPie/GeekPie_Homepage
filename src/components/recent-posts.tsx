import { getSortedPostsData } from "@/lib/posts";
import { PostCard } from "@/components/post/post-card";
import { Link } from "next-view-transitions";
import { Button } from "@/components/ui/button";
import { CopyLinkButton } from "@/components/copy-link-button";
import { ArrowRight, CalendarPlus, Rss } from "lucide-react";

export function RecentPosts() {
  const blogs = getSortedPostsData("blog");
  const events = getSortedPostsData("event");

  const allPosts = [...blogs, ...events]
    .filter((post) => !post.draft)
    .sort((a, b) => {
      return (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0);
    });

  const recentPosts = allPosts.slice(0, 3);

  return (
    <div className="flex flex-col p-10 py-20 gap-5 items-center w-full">
      <h2 className="scroll-m-20 text-3xl font-bold tracking-tight lg:text-5xl">
        活动与博客
      </h2>
      <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed text-center">
        探索我们的最新动态和技术分享
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {recentPosts.map((post) => (
          <PostCard key={`${post.type}-${post.slug}`} post={post} />
        ))}
      </div>
      <div className="mt-4 flex justify-center">
        <Button asChild size="lg" className="group min-h-11 px-6">
          <Link href="/posts">
            查看更多推文
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </Button>
      </div>
      <div className="mt-2 pt-5 border-t border-border/60 w-full max-w-2xl flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex flex-wrap items-center justify-center rounded-lg border bg-muted/40 p-1">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground [@media(pointer:coarse)]:min-h-11"
            >
              <a href="/rss.xml" target="_blank" rel="noopener noreferrer">
                <Rss aria-hidden="true" className="h-3.5 w-3.5" />
                订阅 RSS 源
              </a>
            </Button>
            <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-border" />
            <CopyLinkButton
              path="/rss.xml"
              label="复制链接"
              srSuffix="（RSS 源）"
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground [@media(pointer:coarse)]:min-h-11"
            />
          </div>
          <div className="inline-flex flex-wrap items-center justify-center rounded-lg border bg-muted/40 p-1">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground [@media(pointer:coarse)]:min-h-11"
            >
              <a
                href="/api/geekpie-events.ics"
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarPlus aria-hidden="true" className="h-3.5 w-3.5" />
                订阅活动日历
              </a>
            </Button>
            <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-border" />
            <CopyLinkButton
              path="/api/geekpie-events.ics"
              label="复制链接"
              srSuffix="（活动日历）"
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground [@media(pointer:coarse)]:min-h-11"
            />
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center text-pretty">
          活动日历为 .ics 格式，可直接下载或点击复制链接至日历软件订阅。
        </p>
      </div>
    </div>
  );
}
