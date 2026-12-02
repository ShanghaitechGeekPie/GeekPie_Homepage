"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BorderBeam } from "@/components/magicui/border-beam";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { formatPostDate } from "@/lib/post-meta";
import type { PostData } from "@/lib/posts";

export function EventInfoCard({ post }: { post: PostData }) {
  const start = post.start ? new Date(post.start) : null;
  const end = post.end ? new Date(post.end) : null;
  const [status, setStatus] = useState<"upcoming" | "ongoing" | "ended">("ended");

  useEffect(() => {
    const now = new Date();
    const startDate = post.start ? new Date(post.start) : null;
    const endDate = post.end ? new Date(post.end) : null;

    if (startDate && now < startDate) {
      setStatus("upcoming");
    } else if (startDate && endDate && now >= startDate && now <= endDate) {
      setStatus("ongoing");
    } else {
      setStatus("ended");
    }
  }, [post.start, post.end]);

  const getStatusBorderColor = (status: string) => {
    switch (status) {
      case "ongoing":
        return "from-transparent via-green-500 to-transparent";
      case "upcoming":
        return "from-transparent via-purple-500 to-transparent";
      default:
        return "from-transparent via-gray-500 to-transparent";
    }
  };

  return (
    <Card className="relative w-full overflow-hidden mb-8">
      <CardHeader className="flex flex-row justify-between items-center gap-2 flex-wrap">
        <CardTitle className="text-xl">活动信息</CardTitle>
        {post.link && (
          <InteractiveHoverButton
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-auto"
          >
            <span className="px-4">活动链接</span>
          </InteractiveHoverButton>
        )}
      </CardHeader>
      <CardContent className="px-6 py-4">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          {post.place && (
            <>
              <dt className="font-bold text-muted-foreground">地点：</dt>
              <dd className="text-foreground">{post.place}</dd>
            </>
          )}
          {post.start && start && !Number.isNaN(start.getTime()) && (
            <>
              <dt className="font-bold text-muted-foreground">开始：</dt>
              <dd className="text-foreground">
                {formatPostDate(post.start, true)}
              </dd>
            </>
          )}
          {post.end && end && !Number.isNaN(end.getTime()) && (
            <>
              <dt className="font-bold text-muted-foreground">结束：</dt>
              <dd className="text-foreground">
                {formatPostDate(post.end, true)}
              </dd>
            </>
          )}
          {post.guest && Array.isArray(post.guest) && post.guest.length > 0 && (
            <div className="col-span-2 mt-2">
              <dt className="font-bold text-muted-foreground mb-2">
                嘉宾 / 组织：
              </dt>
              <dd className="text-foreground">
                <ul className="flex flex-wrap gap-2">
                  {post.guest.map((guest: string) => (
                    <li
                      key={guest}
                      className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full text-sm"
                    >
                      {!guest.startsWith("/") && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={`https://github.com/${guest.split("/")[0]}.png`}
                          alt=""
                          width={20}
                          height={20}
                          loading="lazy"
                          decoding="async"
                          className="w-5 h-5 rounded-full"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display =
                              "none";
                          }}
                        />
                      )}
                      <span>
                        {(guest.startsWith("/")
                          ? guest.slice(1)
                          : guest
                        ).replace("/", " / ")}
                      </span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>
      </CardContent>
      <BorderBeam
        duration={5}
        size={300}
        reverse
        className={getStatusBorderColor(status)}
      />
    </Card>
  );
}
