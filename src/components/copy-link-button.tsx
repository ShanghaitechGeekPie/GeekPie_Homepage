"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyLinkButton({
  path,
  label = "复制链接",
  copiedLabel = "已复制",
  srSuffix,
  variant = "outline",
  size = "default",
  className,
}: {
  path: string;
  label?: string;
  copiedLabel?: string;
  srSuffix?: string;
  variant?: "outline" | "ghost" | "secondary" | "default";
  size?: "sm" | "default" | "icon";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      const targetUrl = /^https?:\/\//.test(path)
        ? path
        : `${window.location.origin}${path}`;
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={handleCopy}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-green-500" aria-hidden="true" />
          <span>{copiedLabel}</span>
          {srSuffix && <span className="sr-only">{srSuffix}</span>}
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          <span>{label}</span>
          {srSuffix && <span className="sr-only">{srSuffix}</span>}
        </>
      )}
    </Button>
  );
}
