import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { leaders, alumni } from "@/statics/members";
import Link from "next/link";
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
    title: "Members",
    description:
      "Meet passionate members and alumni of GeekPie Association at ShanghaiTech University.",
  };
}

interface MemberEntry {
  image: string;
  title: string;
  subtitle: string;
  handle: string;
  url: string;
}

function MemberCard({
  member,
  showHandle = false,
  eager = false,
}: {
  member: MemberEntry;
  showHandle?: boolean;
  eager?: boolean;
}) {
  const isExternal = /^https?:\/\//.test(member.url);
  const Heading = showHandle ? "h3" : "h4";

  const cardInner = (
    <>
      <div className="h-80 w-full overflow-hidden rounded-md transition-shadow duration-500 group-hover:shadow-md">
        <img
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          src={member.image}
          alt={member.title}
          width={800}
          height={800}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      <div className="px-2 pt-2 sm:pb-0 sm:pt-4">
        <div className="flex justify-between items-center gap-2">
          <Heading className="text-base font-medium transition-colors duration-300 group-hover:text-primary">
            {member.title}
          </Heading>
          {showHandle && (
            <span className="text-xs text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
              {member.handle}
            </span>
          )}
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-muted-foreground inline-block text-sm transition duration-300">
            {member.subtitle}
          </span>
          {isExternal && (
            <div className="inline-block translate-y-8 text-sm tracking-wide opacity-0 transition-all duration-500 hover:underline group-hover:translate-y-0 group-hover:opacity-100">
              Link
            </div>
          )}
        </div>
      </div>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={member.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        {cardInner}
      </a>
    );
  }

  return <div className="group">{cardInner}</div>;
}

export default function PeoplesPage() {
  const alumniGroups = alumni.reduce(
    (groups, member) => {
      const year = member.handle.trim();
      const last = groups[groups.length - 1];
      if (last && last.year === year) {
        last.members.push(member);
      } else {
        groups.push({ year, members: [member] });
      }
      return groups;
    },
    [] as { year: string; members: typeof alumni }[],
  );

  return (
    <>
      <div className="container mx-auto py-6 px-4 max-w-5xl">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">首页</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>成员介绍</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <main id="main-content" className="w-full flex flex-col items-center">
        <h1 className="text-6xl font-bold my-5">Meet GeekPie</h1>

        <div className="mx-5">
          <section className="py-5 md:py-10">
            <div className="mx-auto max-w-5xl border-t px-6">
              <div className="mt-12 gap-4 sm:grid sm:grid-cols-2 md:mt-24">
                <div className="sm:w-2/5 flex justify-center items-center">
                  <h2 className="text-3xl font-bold sm:text-4xl">Leadership</h2>
                </div>
                <div className="mt-6 sm:mt-0">
                  <p>
                    江山代有才人出。
                    <br />
                    GeekPie_ 的多元方向，
                    <br />
                    离不开强而有力的骨干力量。
                  </p>
                </div>
              </div>
              <div className="mt-12 md:mt-24">
                <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {leaders.map((member, index) => (
                    <MemberCard
                      key={`${member.title}-${index}`}
                      member={member}
                      showHandle
                      eager={index < 3}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section className="py-5 md:py-10">
            <div className="mx-auto max-w-5xl border-t px-6">
              <div className="mt-12 gap-4 sm:grid sm:grid-cols-2 md:mt-24">
                <div className="sm:w-2/5 flex justify-center items-center">
                  <h2 className="text-3xl font-bold sm:text-4xl">Alumni</h2>
                </div>
                <div className="mt-6 sm:mt-0">
                  <p>
                    GeekPie_ 学生社团自 2014 年创立以来，
                    <br />
                    无数的优秀人才从这里走出，
                    <br />
                    成为各行各业的新星。
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-col md:flex-row mb-0 gap-3 items-center justify-end">
                <div className="text-sm text-muted-foreground">
                  在 Linkedin 上关注我们的动向
                </div>
                <InteractiveHoverButton
                  href="https://www.linkedin.com/company/geekpie/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="justify-self-end"
                >
                  GeekPie
                </InteractiveHoverButton>
                <InteractiveHoverButton
                  href="https://www.linkedin.com/company/shanghaitech-geekpie-hpc-team/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="justify-self-end"
                >
                  GeekPie_HPC
                </InteractiveHoverButton>
              </div>
              <nav
                aria-label="校友毕业年份快速跳转"
                className="mt-8 flex flex-wrap items-center gap-2"
              >
                <span className="text-xs font-medium text-muted-foreground">
                  按届跳转：
                </span>
                {alumniGroups.map(({ year }) => (
                  <a
                    key={year}
                    href={`#class-${year}`}
                    className="rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {year}
                  </a>
                ))}
              </nav>
              <div className="mt-6 md:mt-16 space-y-12">
                {alumniGroups.map(({ year, members }) => (
                  <div
                    key={year}
                    id={`class-${year}`}
                    className="cv-auto-section scroll-mt-24"
                  >
                    <div className="flex items-center gap-4 mb-8">
                      <h3 className="text-lg font-semibold whitespace-nowrap">
                        Class of {year}
                      </h3>
                      <div className="flex-1 border-t" />
                    </div>
                    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                      {members.map((member, index) => (
                        <MemberCard
                          key={`${member.title}-${index}`}
                          member={member}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
