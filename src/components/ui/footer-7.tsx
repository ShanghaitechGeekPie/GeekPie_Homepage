import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { Link } from "next-view-transitions";
import React from "react";

interface Footer7Props {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  sections?: Array<{
    title: string;
    links: Array<{ name: string; href: string; description?: string }>;
  }>;
  description?: string;
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
  }>;
  copyright?: string;
  legalLinks?: Array<{
    name: string;
    href: string;
  }>;
}

export const Footer7 = ({
  logo = {
    url: "https://geekpie.club",
    src: "/geekpie_Logo.svg",
    alt: "GeekPie_",
    title: "Association",
  },
  sections = [],
  description = "",
  socialLinks = [],
  copyright = "",
  legalLinks = [],
}: Footer7Props) => {
  return (
    <section className="py-32">
      <div className="container mx-auto">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full flex-col justify-between gap-6 lg:items-start">
            {/* Logo */}
            <div className="flex items-center gap-2 lg:justify-start">
              <a href={logo.url}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  title={logo.title}
                  width={289}
                  height={77}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto dark:invert-0 invert-100"
                />
              </a>
              <h2 className="text-xl font-semibold">{logo.title}</h2>
            </div>
            <p className="max-w-[70%] text-sm text-muted-foreground">
              {description}
            </p>
            <TooltipProvider>
              <ul className="flex items-center space-x-6 text-muted-foreground">
                {socialLinks.map((social, idx) => {
                  const isExternal = /^https?:\/\//.test(social.href);
                  return (
                    <li
                      key={idx}
                      className="font-medium hover:text-primary transition-colors"
                    >
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <a
                            href={social.href}
                            aria-label={social.label}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                          >
                            <span aria-hidden="true">{social.icon}</span>
                          </a>
                        </TooltipTrigger>
                        <TooltipContent side="bottom">
                          <p>{social.label}</p>
                        </TooltipContent>
                      </Tooltip>
                    </li>
                  );
                })}
              </ul>
            </TooltipProvider>
          </div>
          <div className="grid w-full gap-6 md:grid-cols-3 lg:gap-20">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {section.links.map((link, linkIdx) => {
                    const isInternalPage =
                      link.href.startsWith("/") &&
                      !link.href.startsWith("/api/") &&
                      !link.href.endsWith(".xml");
                    return (
                      <li
                        key={linkIdx}
                        className="font-medium hover:text-primary transition-colors"
                      >
                        {isInternalPage ? (
                          <Link
                            href={link.href}
                            title={link.description || undefined}
                          >
                            {link.name}
                          </Link>
                        ) : (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={link.description || undefined}
                          >
                            {link.name}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 border-t py-8 text-xs font-medium text-muted-foreground md:flex-row md:items-center md:text-left">
          <p className="order-2 md:order-1">{copyright}</p>
          <ul className="order-1 flex flex-col gap-2 md:order-2 md:flex-row">
            {legalLinks.map((link, idx) => (
              <li key={idx} className="hover:text-primary">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
