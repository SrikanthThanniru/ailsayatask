"use client";

import { Atom, BookOpen, Heart, Home, Hourglass, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function KidsIcon({ className }: { className?: string }) {
  return (
    <span
      className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border border-current text-[10px] font-bold leading-none ${className ?? ""}`}
      aria-hidden
    >
      C
    </span>
  );
}

const items = [
  { label: "Browse", href: "/browse", icon: Home, custom: false },
  { label: "Saved", href: "/saved", icon: Heart, custom: false },
  { label: "Popular", href: "/popular", icon: Star, custom: false },
  { label: "History", href: "/history", icon: Hourglass, custom: false },
  { label: "Science Fiction", href: "/science-fiction", icon: Atom, custom: false },
  { label: "Kids", href: "/kids", icon: null, custom: true },
] as const;

function isSidebarActive(pathname: string, href: string) {
  if (href === "/saved") return pathname === "/saved";
  return pathname === href;
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-[220px] shrink-0 flex-col gap-8 border-r border-zinc-200/60 bg-[#FEF9E7] px-5 py-8 shadow-[1px_0_0_rgba(0,0,0,0.04)] lg:w-[240px]">
      <Link href="/saved" className="flex items-center gap-2 text-[#2563eb]">
        <BookOpen className="size-7 shrink-0" strokeWidth={1.75} aria-hidden />
        <span className="text-lg font-semibold tracking-tight">Chai Reader</span>
      </Link>
      <nav className="flex flex-col gap-1" aria-label="Primary">
        {items.map(({ label, href, icon: Icon, custom }) => {
          const active = isSidebarActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-white text-[#3B82F6] shadow-sm ring-1 ring-black/5"
                  : "text-zinc-600 hover:bg-white/60 hover:text-zinc-900"
              }`}
              aria-current={active ? "page" : undefined}
            >
              {custom ? (
                <KidsIcon className={active ? "text-[#3B82F6]" : "text-zinc-500"} />
              ) : Icon ? (
                <Icon
                  className={`size-[18px] shrink-0 ${active ? "text-[#3B82F6]" : "text-zinc-500 opacity-90"}`}
                  strokeWidth={1.75}
                  aria-hidden
                />
              ) : null}
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
