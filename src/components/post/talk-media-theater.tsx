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

  const syncIframeTheme = React.useCallback(() => {
    const win = slidesFrameRef.current?.contentWindow;
    const doc = win?.document;
    if (!win || !doc || !resolvedTheme) return;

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
  }, [resolvedTheme, theme]);

  React.useEffect(() => {
    if (!slidesUrl || !resolvedTheme) return;
    const schemaValue =
      theme === "dark" || theme === "light" ? theme : "auto";
    try {
      window.localStorage.setItem("slidev-color-schema", schemaValue);
    } catch {
      // Ignore storage access errors
    }
    syncIframeTheme();
  }, [slidesUrl, resolvedTheme, theme, syncIframeTheme]);

  if (!videoUrl && !slidesUrl) {
    return null;
  }

  return (
    <div className="not-prose mb-10 space-y-8">
      {videoUrl && (
        <div className="overflow-hidden rounded-xl border bg-black shadow-sm">
          <video
            controls
            playsInline
            preload="metadata"
            poster={posterUrl}
            crossOrigin="anonymous"
            width={1280}
            height={720}
            className="aspect-video w-full bg-black object-contain"
          >
            <source src={videoUrl} />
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
                新标签页打开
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
            <iframe
              ref={slidesFrameRef}
              src={slidesUrl}
              title={`${title} — 在线幻灯片`}
              allowFullScreen
              onLoad={syncIframeTheme}
              className="aspect-video w-full border-0 bg-white dark:bg-zinc-950"
            />
          </div>
        </section>
      )}
    </div>
  );
}
