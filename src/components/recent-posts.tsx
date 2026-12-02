import { getSortedPostsData } from "@/lib/posts";
import { PostCard } from "@/components/post/post-card";
import { Link } from "next-view-transitions";
import { Button } from "@/components/ui/button";
import { CopyLinkButton } from "@/components/copy-link-button";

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
      <div className="flex flex-wrap gap-3 mt-4 items-center justify-center">
        <Button asChild variant="outline">
          <Link href="/posts">查看更多推文</Link>
        </Button>
        <Button asChild variant="outline">
          <a href="/rss.xml" target="_blank" rel="noopener noreferrer">
            订阅 RSS 源
          </a>
        </Button>
        <CopyLinkButton path="/rss.xml" label="复制 RSS 链接" />
        <Button asChild variant="outline">
          <a
            href="/api/geekpie-events.ics"
            target="_blank"
            rel="noopener noreferrer"
          >
            订阅活动日历
          </a>
        </Button>
        <CopyLinkButton path="/api/geekpie-events.ics" label="复制日历链接" />
      </div>
      <span className="text-sm text-muted-foreground mt-2 text-center">
        活动日历为 .ics 格式，可直接下载或点击复制链接至日历软件订阅。
      </span>
    </div>
  );
}
