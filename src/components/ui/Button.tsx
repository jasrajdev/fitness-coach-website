import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const baseClassName =
  "inline-flex cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold tracking-tight no-underline transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed motion-reduce:transition-none";

const variantClassName = {
  primary:
    "bg-[#C7FF3D] text-[#0B0B0D] shadow-[0_0_0_1px_rgba(199,255,61,0.12)] hover:shadow-[0_0_16px_rgba(199,255,61,0.2)] hover:brightness-[1.02] hover:-translate-y-0.5 active:brightness-[0.97]",
  secondary:
    "border border-white/15 bg-transparent text-white hover:bg-white/[0.06] hover:border-white/24 active:bg-white/[0.1]",
} as const;

type Variant = keyof typeof variantClassName;

function mergeClassName(extra?: string) {
  return extra ? `${baseClassName} ${extra}`.trim() : baseClassName;
}

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsAnchor = CommonProps &
  Omit<ComponentProps<"a">, "className" | "children"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button({
  variant = "primary",
  className,
  children,
  href,
  ...rest
}: ButtonProps) {
  const composed = mergeClassName(
    [variantClassName[variant], className].filter(Boolean).join(" ")
  );

  if (href !== undefined) {
    const anchorProps = rest as Omit<ComponentProps<"a">, "className" | "children" | "href">;
    if (isExternalHref(href)) {
      return (
        <a href={href} className={composed} {...anchorProps}>
          {children}
        </a>
      );
    }
    const prefersNoScrollToTop = href.startsWith("#");

    return (
      <Link
        href={href}
        className={composed}
        {...anchorProps}
        scroll={prefersNoScrollToTop ? false : undefined}
      >
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as Omit<
    ComponentProps<"button">,
    "className" | "children"
  >;

  return (
    <button type={type} className={composed} {...buttonProps}>
      {children}
    </button>
  );
}
