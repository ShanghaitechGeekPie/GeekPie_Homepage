import { getSeriesPosts } from "@/lib/posts";
import { PieTalkEpisodeCard } from "./pie-talk-episode-card";

export function PieTalkShowcase() {
  const talks = getSeriesPosts("pie-talk");
  const latestTalk = talks[0];

  if (!latestTalk) {
    return null;
  }

  return (
    <section className="cv-auto-section flex w-full flex-col items-center gap-5 px-6 py-20 sm:px-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary uppercase">
          GeekPie_ 技术分享系列
        </span>
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight lg:text-5xl">
          Pie Talk
        </h2>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
          围绕工程实践、开源协作与前沿技术展开的轻量技术沙龙，沉淀每一期的在线 Slides 与全程录屏
        </p>
      </div>

      <div className="w-full max-w-6xl">
        <PieTalkEpisodeCard
          post={latestTalk}
          variant="featured"
          showSeriesLink
          seriesCount={talks.length}
        />
      </div>
    </section>
  );
}
