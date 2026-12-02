import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { GeekPie_ } from "@/components/geekpie";
import { NavMenu } from "@/components/navigation";
import { Footer7 } from "@/components/ui/footer-7";
import { departlinks, friendlinks, links, services } from "@/statics/links";
import { footerSocials } from "@/statics/home";
import Link from "next/link";
import { ViewTransitions } from "next-view-transitions";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  fallback: ["system-ui", "sans-serif"],
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://geekpie.club"
).replace(/\/$/, "");

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GeekPie_ Association @ ShanghaiTech SIST",
    template: "%s | GeekPie_",
  },
  description:
    "For those who love Tech! We are GeekPie Association from ShanghaiTech University.",
  manifest: "/site.webmanifest",
  openGraph: {
    title: "GeekPie_ Association @ ShanghaiTech SIST",
    description:
      "For those who love Tech! We are GeekPie Association from ShanghaiTech University.",
    siteName: "GeekPie_",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary",
    title: "GeekPie_ Association @ ShanghaiTech SIST",
    description:
      "For those who love Tech! We are GeekPie Association from ShanghaiTech University.",
  },
  alternates: {
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: "GeekPie Posts" },
      ],
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-cn" suppressHydrationWarning>
      <body
        className={`${montserrat.className} ${montserrat.variable} antialiased relative flex flex-col justify-center items-stretch`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          themes={["light", "dark", "system"]}
          value={{ light: "light", dark: "dark" }}
        >
          <ViewTransitions>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-md focus:ring-2 focus:ring-ring"
            >
              跳转到主内容
            </a>
            <header className="sticky top-0 z-40 p-3 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="max-w-5xl mx-auto flex justify-between items-center">
                <Link
                  className="min-w-fit hidden md:block"
                  href="/"
                  aria-label="GeekPie_ 首页"
                >
                  <GeekPie_ className="min-h-[2rem] max-h-[2rem]" />
                </Link>
                <NavMenu className="" />
              </div>
            </header>
            {children}
          <footer className="nav-footer flex items-center justify-center w-full p-5 border-t bg-transparent backdrop-blur-sm">
            <Footer7
              logo={{
                url: process.env.NEXT_PUBLIC_SITE_URL || "https://geekpie.club",
                src: "/geekpie_Logo.svg",
                alt: "GeekPie_",
                title: "Association",
              }}
              description="上海科技大学 GeekPie 学生社团 @ SIST"
              sections={[
                {
                  title: "GeekPie_",
                  links: [
                    {
                      name: "Github",
                      href: "https://github.com/ShanghaitechGeekPie/",
                    },
                    ...links.map((link) => {
                      return {
                        name: link.title,
                        href: link.href,
                        description: link.description,
                      };
                    }),
                  ],
                },
                {
                  title: "服务",
                  links: [
                    ...services.map((link) => {
                      return {
                        name: link.title,
                        href: link.href,
                        description: link.description,
                      };
                    }),
                  ],
                },
                {
                  title: "友链",
                  links: [
                    ...departlinks.map((link) => {
                      return {
                        name: link.title,
                        href: link.href,
                        description: link.description,
                      };
                    }),
                    ...friendlinks.map((link) => {
                      return {
                        name: link.title,
                        href: link.href,
                        description: link.description,
                      };
                    }),
                  ],
                },
              ]}
              copyright="Made with ❤️ by ZAMBAR @ GeekPie_"
              socialLinks={footerSocials.map((s) => ({
                ...s,
                href: s.mask ? `/contact/${s.name}` : s.href,
              }))}
              legalLinks={[
                {
                  name: "沪ICP备2021011443号-2",
                  href: "https://beian.miit.gov.cn/",
                },
              ]}
            />
          </footer>
          </ViewTransitions>
        </ThemeProvider>
      </body>
    </html>
  );
}
