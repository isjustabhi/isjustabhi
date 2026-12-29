import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const variants = {
  primary:
    "rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:text-[#07090d]",
  secondary:
    "rounded-full border border-ink-line bg-ink-elevated px-5 py-2.5 text-sm font-medium text-mist transition hover:border-mist/30",
  ghost:
    "rounded-full px-4 py-2.5 text-sm font-medium text-mist-muted underline-offset-[6px] transition hover:text-mist hover:underline",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  external?: boolean;
}) {
  const classes = cn("inline-flex items-center justify-center focus-ring", variants[variant], className);

  if (external || href.startsWith("mailto:")) {
    const isFile = /\.(pdf|png|jpg|jpeg|svg|zip)$/i.test(href);
    return (
      <a
        href={href}
        className={classes}
        target={isFile || href.startsWith("mailto:") ? undefined : "_blank"}
        rel={isFile || href.startsWith("mailto:") ? undefined : "noreferrer"}
        download={isFile || undefined}
      >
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
