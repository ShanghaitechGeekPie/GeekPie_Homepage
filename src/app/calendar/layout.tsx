import type { Metadata } from "next";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "活动日历",
  description: "GeekPie 学生社团近期活动、比赛与技术分享日历。",
};

export default function CalendarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-6 flex flex-col w-full">
      <div className="flex flex-col items-center justify-center">
        <DotPattern
          className={cn(
            "[mask-image:radial-gradient(80vh_circle_at_center,white,transparent)]",
            "fixed -z-1",
          )}
        />
        {children}
      </div>
    </div>
  );
}
