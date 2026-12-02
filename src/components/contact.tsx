"use client";

import { RetroGrid as MagicRetroGrid } from "@/components/magicui/retro-grid";
import { footerSocials } from "@/statics/home";

const links = footerSocials
  .filter((item) => item.contact)
  .map((item) => ({
    icon: item.icon,
    name: item.name,
    label: item.label,
    href: item.mask ? `/contact/${item.name}` : item.href,
  }));

export function RetroGrid() {
  return (
    <div className="relative flex h-[500px] w-full flex-col gap-5 items-center justify-center overflow-hidden">
      <h2 className="pointer-events-none z-10 wrap-anywhere p-5 bg-gradient-to-b from-[#ffd319] via-[#ff2975] to-[#8c1eff] bg-clip-text text-center text-7xl font-bold leading-none tracking-tighter text-transparent">
        Contact Us
      </h2>

      <div className="flex items-center justify-center gap-3">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-label={link.label}
            target={link.name === "email" ? undefined : "_blank"}
            rel={link.name === "email" ? undefined : "noopener noreferrer"}
            className="inline-flex items-center justify-center [&_svg]:w-6 [&_svg]:h-6 hover:opacity-80 hover:scale-110 active:scale-90 transition-all"
          >
            <span aria-hidden="true">{link.icon}</span>
          </a>
        ))}
      </div>

      <img
        src="/geekpie_retro.png"
        alt="GeekPie Retro"
        width={424}
        height={600}
        loading="lazy"
        decoding="async"
        className="h-[200px] w-auto -z-10 dark:invert-100"
      />

      <MagicRetroGrid className="[mask-image:linear-gradient(to_bottom,transparent_30%,#000_100%)]" />
    </div>
  );
}
