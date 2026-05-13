"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/home" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

function isTopActive(pathname: string, href: string) {
  if (href === "/categories") {
    return pathname === "/categories" || pathname === "/saved";
  }
  return pathname === href;
}

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between gap-6 border-b border-zinc-200/80 bg-white px-6 py-5 lg:px-10">
      <div className="hidden w-[120px] shrink-0 sm:block" aria-hidden />
      <nav
        className="flex flex-1 flex-wrap items-center justify-center gap-6 text-sm font-medium text-zinc-600 lg:gap-10"
        aria-label="Secondary"
      >
        {links.map(({ label, href }) => {
          const active = isTopActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={`relative pb-2 transition-colors hover:text-zinc-900 ${active ? "text-zinc-900" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              {label}
              {active ? (
                <span className="absolute inset-x-0 -bottom-1 h-[3px] rounded-sm bg-zinc-900" />
              ) : null}
            </Link>
          );
        })}
      </nav>
      <div className="flex shrink-0 justify-end">
        <Link
          href="/get-started"
          className="rounded-full border border-zinc-900 bg-white px-5 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
        >
          Get started
        </Link>
      </div>
    </header>
  );
}
