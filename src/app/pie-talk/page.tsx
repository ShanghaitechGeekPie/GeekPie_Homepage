import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { ArrowRight, CalendarDays, Presentation } from "lucide-react";
import { getSeriesPosts } from "@/lib/posts";
import { PieTalkEpisodeCard } from "@/components/pie-talk/pie-talk-episode-card";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata: Metadata = {
  title: "Pie Talk",
  description:
    "GeekPie_ Pie Talk 系列技术分享专栏，汇集历期活动回顾、交互式 Slidev 幻灯片与全程录屏回放。",
};

export default function PieTalkPage() {
  const talks = getSeriesPosts("pie-talk");
  const featuredTalk = talks[0];
  const archiveTalks = talks.slice(1);

  return (
    <>
      <div className="container mx-auto max-w-6xl px-4 py-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">首页</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Pie Talk</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <main
        id="main-content"
        className="container mx-auto max-w-6xl space-y-12 px-4 py-12"
      >
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
              GeekPie_ 系列技术分享
            </span>
            <span className="rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              已归档 {talks.length} 期
            </span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                Pie Talk
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                由 GeekPie_ 社员与受邀嘉宾主讲的系列技术沙龙，聚焦开发工作流、开源社区实践与系统工程经验。每期均在站内归档活动记录、可交互 Slides 与全程录屏。
              </p>
            </div>

            <Button
              asChild
              variant="outline"
              className="shrink-0 [@media(pointer:coarse)]:min-h-11"
            >
              <Link href="/calendar">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                查看活动日历
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>

        {featuredTalk ? (
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              最新一期
            </h2>
            <PieTalkEpisodeCard post={featuredTalk} variant="featured" />
          </section>
        ) : (
          <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
            暂无 Pie Talk 归档内容，敬请期待。
          </div>
        )}

        {archiveTalks.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              往期分享（{archiveTalks.length}）
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {archiveTalks.map((talk) => (
                <PieTalkEpisodeCard
                  key={`${talk.type}-${talk.slug}`}
                  post={talk}
                  variant="compact"
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
