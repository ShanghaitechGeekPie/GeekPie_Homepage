"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { ExternalLink, FileCode2, Presentation } from "lucide-react";

interface TalkMediaTheaterProps {
  title: string;
  slidesUrl?: string;
  slidesSourceUrl?: string;
  videoUrl?: string;
  captionsUrl?: string;
  posterUrl?: string;
}

export function TalkMediaTheater({
  title,
  slidesUrl,
  slidesSourceUrl,
  videoUrl,
  captionsUrl,
  posterUrl,
}: TalkMediaTheaterProps) {
  const { theme, resolvedTheme } = useTheme();
  const slidesFrameRef = React.useRef<HTMLIFrameElement>(null);
  const isPdfSlides = Boolean(
    slidesUrl && slidesUrl.split(/[?#]/)[0].toLowerCase().endsWith(".pdf"),
  );
  const needsCorsForTrack = Boolean(
    captionsUrl && /^https?:\/\//i.test(captionsUrl),
  );

  const syncIframeTheme = React.useCallback(() => {
    if (!slidesUrl || isPdfSlides) return;
    const win = slidesFrameRef.current?.contentWindow;
    const doc = win?.document;
    if (!win || !doc || !resolvedTheme) return;

    const lockedScheme = win
      .getComputedStyle(doc.documentElement)
      .getPropertyValue("--geekpie-slides-color-schema")
      .trim();
    if (lockedScheme === "light") {
      doc.documentElement.classList.remove("dark");
      doc.documentElement.classList.add("light");
      return;
    }
    if (lockedScheme === "dark") {
      doc.documentElement.classList.remove("light");
      doc.documentElement.classList.add("dark");
      return;
    }

    const isDark = resolvedTheme === "dark";
    const schemaValue =
      theme === "dark" || theme === "light" ? theme : "auto";

    try {
      window.localStorage.setItem("slidev-color-schema", schemaValue);
      win.dispatchEvent(
        new StorageEvent("storage", {
          key: "slidev-color-schema",
          newValue: schemaValue,
          storageArea: window.localStorage,
        }),
      );
    } catch {
      // Ignore storage access errors
    }

    doc.documentElement.classList.toggle("dark", isDark);
    doc.documentElement.classList.toggle("light", !isDark);
  }, [isPdfSlides, resolvedTheme, slidesUrl, theme]);

  React.useEffect(() => {
    if (!slidesUrl || isPdfSlides || !resolvedTheme) return;
    const schemaValue =
      theme === "dark" || theme === "light" ? theme : "auto";
    try {
      window.localStorage.setItem("slidev-color-schema", schemaValue);
    } catch {
      // Ignore storage access errors
    }
    syncIframeTheme();
  }, [isPdfSlides, slidesUrl, resolvedTheme, theme, syncIframeTheme]);

  if (!videoUrl && !slidesUrl) {
    return null;
  }

  return (
    <div className="not-prose mb-10 space-y-8">
      {videoUrl && (
        <div className="overflow-hidden rounded-xl border bg-black shadow-sm">
          <video
            src={videoUrl}
            controls
            playsInline
            preload="metadata"
            poster={posterUrl}
            crossOrigin={needsCorsForTrack ? "anonymous" : undefined}
            width={1280}
            height={720}
            className="aspect-video w-full bg-black object-contain"
          >
            {captionsUrl && (
              <track
                src={captionsUrl}
                kind="captions"
                srcLang="zh"
                label="中文字幕"
                default
              />
            )}
          </video>
        </div>
      )}

      {slidesUrl && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <Presentation
                className="h-5 w-5 text-primary"
                aria-hidden="true"
              />
              在线 Slides
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <a
                href={slidesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline [@media(pointer:coarse)]:min-h-11"
              >
                {isPdfSlides ? "新标签页打开 PDF" : "新标签页打开"}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {slidesSourceUrl && (
                <a
                  href={slidesSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline [@media(pointer:coarse)]:min-h-11"
                >
                  <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                  slides.md
                </a>
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border bg-background shadow-sm">
            {isPdfSlides ? (
              <object
                data={
                  slidesUrl.includes("#") ? slidesUrl : `${slidesUrl}#view=FitH`
                }
                type="application/pdf"
                aria-label={`${title} — PDF 课件`}
                className="h-[min(70vh,560px)] w-full bg-zinc-100 dark:bg-zinc-900 sm:aspect-[16/10] sm:h-auto"
              >
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground">
                  <p>当前浏览器暂不支持页面内直接预览 PDF 课件。</p>
                  <a
                    href={slidesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border bg-background px-4 py-2 font-medium text-foreground shadow-xs transition-colors hover:bg-muted"
                  >
                    在新标签页打开 / 下载 PDF
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </object>
            ) : (
              <iframe
                ref={slidesFrameRef}
                src={slidesUrl}
                title={`${title} — 在线幻灯片`}
                allowFullScreen
                onLoad={syncIframeTheme}
                className="aspect-video w-full border-0 bg-white dark:bg-zinc-950"
              />
            )}
          </div>
        </section>
      )}
    </div>
  );
}
