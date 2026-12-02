import { Link } from "next-view-transitions";
import { getSortedPostsData } from "@/lib/posts";
import { EventCalendarList } from "@/components/calendar/event-calendar-list";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function CalendarPage() {
  const events = getSortedPostsData("event").filter((post) => !post.draft);

  return (
    <>
      <div className="container mx-auto max-w-5xl px-4 py-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">首页</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>活动日历</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <main id="main-content" className="flex w-full flex-col items-center">
        <h1 className="my-5 text-5xl font-bold tracking-tight sm:text-6xl">
          活动日历
        </h1>
        <p className="mb-6 text-center text-muted-foreground">
          记录 GeekPie_ 学生社团的活动、赛事与技术分享
        </p>
        <EventCalendarList events={events} />
      </main>
    </>
  );
}
