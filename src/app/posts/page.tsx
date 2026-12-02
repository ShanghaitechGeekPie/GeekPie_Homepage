import { getSortedPostsData } from "@/lib/posts";
import { Link } from "next-view-transitions";
import { PostCard } from "@/components/post/post-card";
import { CopyLinkButton } from "@/components/copy-link-button";
import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarPlus, Rss } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "活动与博客",
    description:
      "Explore the latest events and blog posts from GeekPie Association at ShanghaiTech University.",
  };
}

export default function PostsPage() {
  const allEvents = getSortedPostsData("event").filter((post) => !post.draft);
  const allBlogs = getSortedPostsData("blog").filter((post) => !post.draft);
  const recentEvents = allEvents.slice(0, 2);
  const recentBlogs = allBlogs.slice(0, 2);

  return (
    <>
      <div className="container mx-auto py-6 px-4 max-w-4xl">
        <Breadcrumb className="breadcrumb">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">首页</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>活动与博客</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <main
        id="main-content"
        className="container mx-auto py-12 px-4 max-w-4xl space-y-12"
      >
        <div className="flex flex-wrap justify-between items-center gap-3">
          <h1 className="text-6xl font-bold my-5 min-w-fit flex-grow">活动与博客</h1>
          <div className="w-full flex items-center justify-around gap-3 flex-wrap">
            <div className="flex gap-3 items-center justify-center">
              <img
                src="/wechat.jpg"
                alt="WeChat Official Account"
                width={258}
                height={258}
                decoding="async"
                className="w-20 md:w-28 aspect-square shadow-sm"
              />
              <span className="text-left">
                微信公众号
                <br />
                <b>GeekPie 极客派</b>
              </span>
            </div>
            <div className="flex flex-col justify-center items-center sm:items-end gap-2">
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
              <span className="text-xs text-muted-foreground">
                可直接下载或复制链接至日历软件订阅
              </span>
            </div>
          </div>
        </div>

        {/* Events Section */}
        <section>
          <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
            <h2 className="text-3xl font-bold">极客活动 | GeekPie_ Events</h2>
            <Button
              asChild
              className="group shrink-0 px-4 [@media(pointer:coarse)]:min-h-11"
            >
              <Link href="/posts/event">
                全部活动（{allEvents.length}）
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {recentEvents.length > 0 ? (
              recentEvents.map((post) => <PostCard key={post.slug} post={post} />)
            ) : (
              <p className="text-muted-foreground col-span-2">
                暂无活动
              </p>
            )}
          </div>
        </section>

        {/* Blogs Section */}
        <section>
          <div className="flex flex-wrap items-center justify-between mb-6 gap-3">
            <h2 className="text-3xl font-bold">极客日志 | GeekPie_ Blogs</h2>
            <Button
              asChild
              className="group shrink-0 px-4 [@media(pointer:coarse)]:min-h-11"
            >
              <Link href="/posts/blog">
                全部博客（{allBlogs.length}）
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {recentBlogs.length > 0 ? (
              recentBlogs.map((post) => <PostCard key={post.slug} post={post} />)
            ) : (
              <p className="text-muted-foreground col-span-2">
                暂无博客
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
