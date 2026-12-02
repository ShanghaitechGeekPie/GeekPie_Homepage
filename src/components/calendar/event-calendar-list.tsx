"use client";

import { useEffect, useState } from "react";
import { Link } from "next-view-transitions";
import { CalendarPlus, MapPin, Clock, Users } from "lucide-react";
import type { PostData } from "@/lib/posts";
import { formatPostDate } from "@/lib/post-meta";
import { getDescription } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BorderBeam } from "@/components/magicui/border-beam";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { CopyLinkButton } from "@/components/copy-link-button";
import { TagsList } from "@/components/post/tags";

type EventStatus = "ongoing" | "upcoming" | "ended";

const STATUS_META: Record<
  EventStatus,
  {
    sectionTitle: string;
    badgeLabel: string;
    badgeClass: string;
    beamClass: string;
  }
> = {
  ongoing: {
    sectionTitle: "正在进行",
    badgeLabel: "进行中",
    badgeClass:
      "bg-green-500/15 text-green-700 dark:text-green-300 border-green-500/30",
    beamClass: "from-transparent via-green-500 to-transparent",
  },
  upcoming: {
    sectionTitle: "即将开始",
    badgeLabel: "即将开始",
    badgeClass:
      "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30",
    beamClass: "from-transparent via-purple-500 to-transparent",
  },
  ended: {
    sectionTitle: "往期回顾",
    badgeLabel: "已结束",
    badgeClass: "bg-muted text-muted-foreground border-border",
    beamClass: "from-transparent via-gray-500 to-transparent",
  },
};

function computeEventStatus(event: PostData, now: Date): EventStatus {
  const start = event.start ? new Date(event.start) : null;
  const end = event.end ? new Date(event.end) : null;

  if (start && !Number.isNaN(start.getTime())) {
    if (now < start) return "upcoming";
    if (end && !Number.isNaN(end.getTime()) && now >= start && now <= end) {
      return "ongoing";
    }
    return "ended";
  }

  return "ended";
}

function EventCard({
  event,
  status,
}: {
  event: PostData;
  status: EventStatus;
}) {
  const meta = STATUS_META[status];
  const summaryText = getDescription(event.content, event.summary, 140);

  return (
    <Card
      className={`relative flex h-full flex-col overflow-hidden ${
        event.cover ? "pt-0" : ""
      }`}
    >
      {event.cover && (
        <Link
          href={`/posts/event/${event.slug}/`}
          className="block aspect-[16/9] w-full overflow-hidden border-b"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={event.cover}
            alt={event.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </Link>
      )}
      <CardHeader className="gap-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-xl leading-snug">
            <Link
              href={`/posts/event/${event.slug}/`}
              className="hover:underline"
            >
              {event.title}
            </Link>
          </CardTitle>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${meta.badgeClass}`}
          >
            {meta.badgeLabel}
          </span>
        </div>
        {summaryText && <CardDescription>{summaryText}</CardDescription>}
      </CardHeader>

      <CardContent className="flex-1 space-y-3 text-sm">
        <dl className="space-y-2 text-muted-foreground">
          {event.place && (
            <div className="flex items-start gap-2">
              <dt className="flex shrink-0 items-center gap-1 font-medium text-foreground">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>地点：</span>
              </dt>
              <dd>{event.place}</dd>
            </div>
          )}
          {event.start ? (
            <div className="flex items-start gap-2">
              <dt className="flex shrink-0 items-center gap-1 font-medium text-foreground">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>时间：</span>
              </dt>
              <dd>
                {formatPostDate(event.start, true)}
                {event.end ? ` ~ ${formatPostDate(event.end, true)}` : ""}
              </dd>
            </div>
          ) : (
            <div className="flex items-start gap-2">
              <dt className="flex shrink-0 items-center gap-1 font-medium text-foreground">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>日期：</span>
              </dt>
              <dd>{formatPostDate(event.date)}</dd>
            </div>
          )}
        </dl>

        {Array.isArray(event.guest) && event.guest.length > 0 && (
          <div className="pt-1">
            <div className="mb-1.5 flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>嘉宾 / 组织</span>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {event.guest.map((guest: string) => (
                <li
                  key={guest}
                  className="flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs"
                >
                  {!guest.startsWith("/") && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={`https://github.com/${guest.split("/")[0]}.png`}
                      alt=""
                      width={16}
                      height={16}
                      loading="lazy"
                      decoding="async"
                      className="h-4 w-4 rounded-full"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  )}
                  <span>
                    {(guest.startsWith("/") ? guest.slice(1) : guest).replace(
                      "/",
                      " / ",
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <TagsList tags={event.tags || []} type="event" />
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <Button asChild variant="outline" size="sm">
          <Link href={`/posts/event/${event.slug}/`}>查看详情</Link>
        </Button>
        {event.link && (
          <InteractiveHoverButton
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm"
          >
            活动入口
          </InteractiveHoverButton>
        )}
      </CardFooter>

      <BorderBeam
        duration={5}
        size={300}
        reverse
        className={meta.beamClass}
      />
    </Card>
  );
}

export function EventCalendarList({ events }: { events: PostData[] }) {
  const [statusMap, setStatusMap] = useState<Record<string, EventStatus>>({});

  useEffect(() => {
    const now = new Date();
    const nextMap: Record<string, EventStatus> = {};
    for (const event of events) {
      nextMap[event.slug] = computeEventStatus(event, now);
    }
    setStatusMap(nextMap);
  }, [events]);

  const buckets: Record<EventStatus, PostData[]> = {
    ongoing: [],
    upcoming: [],
    ended: [],
  };

  for (const event of events) {
    const status = statusMap[event.slug] ?? "ended";
    buckets[status].push(event);
  }

  buckets.upcoming.sort(
    (a, b) =>
      (Date.parse(a.start || a.date) || 0) -
      (Date.parse(b.start || b.date) || 0),
  );
  buckets.ongoing.sort(
    (a, b) =>
      (Date.parse(a.end || a.start || a.date) || 0) -
      (Date.parse(b.end || b.start || b.date) || 0),
  );
  buckets.ended.sort(
    (a, b) =>
      (Date.parse(b.start || b.date) || 0) -
      (Date.parse(a.start || a.date) || 0),
  );

  const orderedStatuses: EventStatus[] = ["ongoing", "upcoming", "ended"];

  return (
    <div className="w-full max-w-5xl space-y-12 px-4 py-4">
      <div className="flex flex-col items-center justify-between gap-4 rounded-xl border bg-card/70 p-4 backdrop-blur-sm sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-medium">订阅 GeekPie_ 活动日历</p>
          <p className="text-sm text-muted-foreground">
            支持导入或订阅至 Apple 日历、Google Calendar、Outlook 等日历软件
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button asChild variant="outline" size="sm">
            <a
              href="/api/geekpie-events.ics"
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>下载 / 订阅日历 (.ics)</span>
            </a>
          </Button>
          <CopyLinkButton
            path="/api/geekpie-events.ics"
            label="复制订阅链接"
            size="sm"
          />
        </div>
      </div>

      {events.length === 0 ? (
        <div className="border-t py-12 text-center text-muted-foreground">
          暂无活动安排，欢迎关注后续发布。
        </div>
      ) : (
        orderedStatuses.map((status) => {
          const list = buckets[status];
          if (list.length === 0) return null;
          return (
            <section key={status} className="space-y-6 border-t pt-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {STATUS_META[status].sectionTitle}
                </h2>
                <span className="text-sm text-muted-foreground">
                  {list.length} 场活动
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {list.map((event) => (
                  <EventCard
                    key={event.slug}
                    event={event}
                    status={status}
                  />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
