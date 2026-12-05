import Link from "next/link";
import type { ReactNode } from "react";

/** Shared layout + button primitives so every page keeps the same rhythm. */

export function Container({
  children,
  className = "",
  id,
  as: Tag = "section",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  labelledBy?: string;
}) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={`relative mx-auto max-w-screen-2xl scroll-mt-24 px-5 md:px-10 lg:px-32 ${className}`}
    >
      {children}
    </Tag>
  );
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "glass" | "outline";
  external?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "glass",
  external,
  className = "",
}: ButtonProps) {
  const base =
    variant === "glass"
      ? "btn-primary hover:-translate-y-0.5"
      : "border border-white/20 text-white hover:bg-white/10";
  const classes = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 ${base} ${focusRing} ${className}`;

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function TechTag({ children }: { children: ReactNode }) {
  return (
    <span dir="auto" className="inline-block rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-1 text-xs text-gray-300 transition-colors group-hover:border-white/30">
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
      {children}
    </p>
  );
}
