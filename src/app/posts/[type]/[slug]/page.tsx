import {
  getPostData,
  getAllPostIds,
  POST_CATEGORY_LABELS,
  formatPostDate,
  PostType,
} from "@/lib/posts";
import { formatEpisodeCode } from "@/lib/post-meta";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { remarkRewriteAssets } from "@/lib/remark-rewrite-assets";
import { notFound } from "next/navigation";
import { extractHeadings } from "@/lib/toc";
import { TableOfContents } from "@/components/post/toc";
import { TagsList } from "@/components/post/tags";
import { EventInfoCard } from "@/components/post/event-info-card";
import { TalkMediaTheater } from "@/components/post/talk-media-theater";
import { AlertTriangle } from "lucide-react";
import rehypePrettyCode, { Options } from "rehype-pretty-code";
import rehypeGithubAlert from "rehype-github-alert";
import { CodeBlock } from "@/components/mdx/code-block";
import type { Metadata } from "next";
import type { ImgHTMLAttributes } from "react";
import { getDescription } from "@/lib/utils";
// import Link from "next/link";
import { Link } from  "next-view-transitions";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Comments from "@/components/post/comments";

const EMPTY_PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const paths = getAllPostIds();
  return paths.length > 0
    ? paths
    : [{ type: "blog", slug: EMPTY_PLACEHOLDER_SLUG }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}): Promise<Metadata> {
  const { type, slug } = await params;

  if (type !== "blog" && type !== "event") {
    notFound();
  }

  if (slug === EMPTY_PLACEHOLDER_SLUG) {
    return { title: "Posts", robots: { index: false, follow: false } };
  }

  let postData;
  try {
    postData = await getPostData(type as PostType, slug);
  } catch {
    notFound();
  }

  return {
    title: postData.title,
    description: getDescription(postData.content, postData.summary, 160),
  };
}

export default async function Post({
  params,
}: {
  params: Promise<{ type: string; slug: string }>;
}) {
  const { type, slug } = await params;

  if (type !== "blog" && type !== "event") {
    notFound();
  }

  if (slug === EMPTY_PLACEHOLDER_SLUG) {
    return (
      <main
        id="main-content"
        className="container mx-auto py-12 px-4 text-center text-muted-foreground"
      >
        暂无文章内容。
      </main>
    );
  }

  let postData;
  try {
    postData = await getPostData(type as PostType, slug);
  } catch {
    notFound();
  }

  const headings = extractHeadings(postData.content);
  const episodeCode = formatEpisodeCode(postData.episode);

  const postHeaderBlock = (
    <>
      {postData.series === "pie-talk" && (
        <div className="not-prose mb-4 flex flex-wrap items-center gap-2">
          <Link
            href="/pie-talk"
            className="rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary hover:bg-primary/15"
          >
            Pie Talk{episodeCode ? ` · ${episodeCode}` : ""}
          </Link>
        </div>
      )}
      <h1 className="text-3xl font-bold tracking-tight mb-4">{postData.title}</h1>
      <div className="not-prose text-sm text-muted-foreground mb-8 flex flex-wrap items-center gap-x-4 gap-y-2">
        {postData.category && POST_CATEGORY_LABELS[postData.category] && (
          <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {POST_CATEGORY_LABELS[postData.category]}
          </span>
        )}
        <span>{formatPostDate(postData.date)}</span>
        {postData.author && <span>作者：{postData.author}</span>}
      </div>

      {postData.source && (
        <div className="not-prose mb-6 rounded-lg border bg-muted/40 px-4 py-2.5 text-sm text-muted-foreground">
          本文改编 / 转载自：
          {postData.sourceUrl ? (
            <a
              href={postData.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              {postData.source}
            </a>
          ) : (
            <span className="font-medium text-foreground">
              {postData.source}
            </span>
          )}
        </div>
      )}

      {postData.draft && (
        <div className="not-prose mb-8 p-4 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-200 rounded-r-lg flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-1" />
          <div>
            <p className="font-semibold">监修中</p>
            <p className="text-sm mt-1">
              该文章仍处于草稿阶段，内容信息可能有变动，请留意。
            </p>
          </div>
        </div>
      )}
    </>
  );

  const prettyCodeOptions: Options = {
    theme: "github-dark",
    keepBackground: false,
    onVisitLine(node) {
      // 防止空行塌陷
      if (node.children.length === 0) {
        node.children = [{ type: "text", value: " " }];
      }
    },
    onVisitHighlightedLine(node) {
      node.properties.className?.push("bg-zinc-800 border-l-2 border-blue-500");
    },
  };

  const components = {
    pre: CodeBlock, // 将 markdown 中的 pre 标签替换为我们的 CodeBlock 组件
    img: (props: ImgHTMLAttributes<HTMLImageElement>) => (
      <span className="my-8 flex flex-col items-center not-prose">
        <a
          href={typeof props.src === "string" ? props.src : undefined}
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...props}
            alt={props.alt || ""}
            loading="lazy"
            decoding="async"
            className="rounded-lg border border-border hover:opacity-80 hover:shadow-lg transition-all duration-200"
          />
        </a>
        {props.alt && (
          <span className="mt-3 text-sm text-muted-foreground text-center block">
            {props.alt}
          </span>
        )}
      </span>
    ),
  };

  return (
    <>
      <div className="container mx-auto py-6 px-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="nav-home">
                <Link href="/">首页</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="nav-posts">
                <Link href="/posts">活动与博客</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="nav-post-type">
                <Link href={`/posts/${type}`}>
                  {type === "event" ? "极客活动" : "极客日志"}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="nav-post-title">{postData.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <main
        id="main-content"
        className="container mx-auto py-12 px-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="hidden lg:block lg:col-span-1 order-1">
            <div className="lg:sticky lg:top-24 space-y-8">
              {type === "event" && <EventInfoCard post={postData} />}
              <TableOfContents headings={headings} />
              <div>
                <h3 className="text-sm font-semibold mb-2 text-muted-foreground">
                  标签
                </h3>
                <TagsList tags={postData.tags || []} type={type as PostType} />
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 order-2">
            <div className="max-w-4xl">
              {postHeaderBlock}

              <TalkMediaTheater
                title={postData.title}
                slidesUrl={postData.slides}
                slidesSourceUrl={postData.slidesSource}
                videoUrl={postData.video}
                captionsUrl={postData.captions}
                posterUrl={postData.cover}
              />
            </div>

            <article className="prose dark:prose-invert max-w-4xl">
              <div className="lg:hidden mb-8 not-prose">
                {type === "event" && <EventInfoCard post={postData} />}
                <TableOfContents headings={headings} />
              </div>

              <MDXRemote
                source={postData.content}
                components={components}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm, remarkRewriteAssets(type, slug)],
                    rehypePlugins: [
                      rehypeSlug,
                      rehypeGithubAlert,
                      [rehypePrettyCode, prettyCodeOptions], // 添加高亮插件
                    ],
                  },
                }}
              />
            </article>

            <div className="max-w-4xl">
              <Comments />
            </div>

            <div className="lg:hidden mt-8 border-t pt-4">
              <h3 className="text-sm font-semibold mb-2 text-muted-foreground">
                标签
              </h3>
              <TagsList tags={postData.tags || []} type={type as PostType} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
