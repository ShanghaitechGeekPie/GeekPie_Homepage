import { getSortedPostsData, PostType } from "@/lib/posts";
import { notFound } from "next/navigation";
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
import { PostListWithFilter } from "@/components/post/post-list-with-filter";
import { Metadata } from "next";

export async function generateMetadata({
  params
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  return {
    title: type === "event" ? "极客活动" : "极客日志",
    description:
      `Explore the latest ${type} posts from GeekPie Association at ShanghaiTech University.`,
  };
}

export function generateStaticParams() {
  return [{ type: "blog" }, { type: "event" }];
}

export default async function PostTypePage(props: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await props.params;

  if (type !== "blog" && type !== "event") {
    notFound();
  }

  const allPosts = getSortedPostsData(type as PostType);
  const allTags = Array.from(new Set(allPosts.flatMap((post) => post.tags || []))).sort();

  return (
    <>
      <div className="container mx-auto py-6 px-4 max-w-4xl">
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
              <BreadcrumbPage>
                {type === "event" ? "极客活动" : "极客日志"}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <main id="main-content">
        <PostListWithFilter allPosts={allPosts} allTags={allTags} type={type} />
      </main>
    </>
  );
}
