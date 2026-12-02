"use client";

import * as React from "react";
import { Link } from "next-view-transitions";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { isotonic } from "./localfont";
import { FaGithub } from "react-icons/fa6";
import { GeekPie_ } from "./geekpie";
import { ModeToggle } from "./toggleDark";
import { links, services, departlinks, friendlinks } from "@/statics/links";

export function NavMenu({ className }: { className?: string }) {
  return (
    <NavigationMenu className={cn(className)} delayDuration={0}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={"bg-transparent hidden md:inline-flex"}
          >
            探索 GeekPie_
          </NavigationMenuTrigger>
          <NavigationMenuTrigger
            className={"bg-transparent md:hidden"}
            aria-label="探索 GeekPie_"
          >
            <div className="w-16">
              <GeekPie_ />
            </div>
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr] max-h-[80vh] overflow-y-auto">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <a
                    className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                    href="https://github.com/ShanghaitechGeekPie/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub
                      className="h-10 w-10 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <div
                      className={cn(
                        `mb-2 mt-1 text-2xl font-medium`,
                        isotonic.className,
                      )}
                    >
                      GeekPie_
                    </div>
                    <p className="text-base leading-tight text-muted-foreground">
                      访问 Github 上的 GeekPie_ 开源仓库
                    </p>
                  </a>
                </NavigationMenuLink>
              </li>
              {links.filter((item) => item.hidden !== true).map((item, index) => (
                <ListItem href={item.href} title={item.title} key={index}>
                  {item.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger className={"bg-transparent"}>
            服务
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[calc(100vw-2rem)] sm:w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[500px] max-h-[80vh] overflow-y-auto">
              {services.filter((item) => item.hidden !== true).map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger className={"bg-transparent"}>
            友链
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="max-h-[80vh] overflow-y-auto">
              <p className="px-4 pt-3 text-xs font-semibold text-muted-foreground">
                社团分部
              </p>
              <ul className="grid w-[calc(100vw-2rem)] sm:w-[400px] gap-3 p-4 pt-2 md:w-[500px] md:grid-cols-2 lg:w-[500px]">
                {departlinks.filter((item) => item.hidden !== true).map((component) => (
                  <ListItem
                    key={component.title}
                    title={component.title}
                    href={component.href}
                  >
                    {component.description}
                  </ListItem>
                ))}
              </ul>
              <hr />
              <p className="px-4 pt-3 text-xs font-semibold text-muted-foreground">
                友情链接
              </p>
              <ul className="grid w-[calc(100vw-2rem)] sm:w-[400px] gap-3 p-4 pt-2 md:w-[500px] md:grid-cols-2 lg:w-[500px]">
                {friendlinks.filter((item) => item.hidden !== true).map((component) => (
                  <ListItem
                    key={component.title}
                    title={component.title}
                    href={component.href}
                  >
                    {component.description}
                  </ListItem>
                ))}
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem className="">
          <ModeToggle />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { href: string }
>(({ className, title, children, href, ...props }, ref) => {
  const isInternalPage =
    href.startsWith("/") && !href.startsWith("/api/") && !href.endsWith(".xml");
  const itemClasses = cn(
    "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
    className,
  );

  return (
    <li>
      <NavigationMenuLink asChild>
        {isInternalPage ? (
          <Link ref={ref} href={href} className={itemClasses} {...props}>
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
              {children}
            </p>
          </Link>
        ) : (
          <a
            ref={ref}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={itemClasses}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
              {children}
            </p>
          </a>
        )}
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
