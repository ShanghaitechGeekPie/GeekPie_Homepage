import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type InteractiveHoverButtonBaseProps = {
  children: React.ReactNode;
  className?: string;
};

type InteractiveHoverButtonAsButton = InteractiveHoverButtonBaseProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    keyof InteractiveHoverButtonBaseProps
  > & {
    href?: undefined;
  };

type InteractiveHoverButtonAsAnchor = InteractiveHoverButtonBaseProps &
  Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof InteractiveHoverButtonBaseProps
  > & {
    href: string;
  };

export type InteractiveHoverButtonProps =
  | InteractiveHoverButtonAsButton
  | InteractiveHoverButtonAsAnchor;

export const InteractiveHoverButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  InteractiveHoverButtonProps
>(({ children, className, ...props }, ref) => {
  const sharedClassName = cn(
    "group relative inline-block w-auto cursor-pointer overflow-hidden rounded-full border bg-background p-2 px-6 text-center font-semibold",
    className,
  );

  const content = (
    <>
      <div className="flex items-center gap-2">
        <div
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-primary transition-all duration-300 group-hover:scale-[100.8]"
        ></div>
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-primary-foreground opacity-0 transition-all duration-300 group-hover:-translate-x-5 group-hover:opacity-100"
      >
        <span>{children}</span>
        <ArrowRight aria-hidden="true" />
      </div>
    </>
  );

  if ("href" in props && typeof props.href === "string") {
    const anchorProps = props as Omit<
      InteractiveHoverButtonAsAnchor,
      "children" | "className"
    >;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={sharedClassName}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = props as Omit<
    InteractiveHoverButtonAsButton,
    "children" | "className"
  >;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={sharedClassName}
      {...buttonProps}
    >
      {content}
    </button>
  );
});

InteractiveHoverButton.displayName = "InteractiveHoverButton";
