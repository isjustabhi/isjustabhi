"use client";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/projects") return pathname === "/projects" || pathname.startsWith("/work/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-line bg-ink-muted/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-mist focus-ring rounded-md">
          <span className="relative h-8 w-8 overflow-hidden rounded-full border border-ink-line">
            <Image
              src="/images/portrait.jpg"
              alt=""
              fill
              sizes="32px"
              className="object-cover object-[center_12%]"
            />
          </span>
          <span className="text-sm font-semibold tracking-tight">Abhi</span>
        </Link>
        <nav className="hidden items-center gap-4 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "text-sm transition-colors hover:text-mist",
                isActive(pathname, item.href) ? "text-signal" : "text-mist-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="focus-ring rounded-md p-2 text-mist"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-ink-line px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "text-sm text-mist-muted",
                  isActive(pathname, item.href) && "text-mist",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
