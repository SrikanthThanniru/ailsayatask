import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Sidebar } from "@/components/chai/Sidebar";
import { TopNav } from "@/components/chai/TopNav";

export function ChaiShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Link
        href="/saved"
        className="flex items-center gap-2 border-b border-zinc-200/60 bg-[#FEF9E7] px-4 py-3 md:hidden"
      >
        <BookOpen className="size-6 shrink-0 text-[#2563eb]" strokeWidth={1.75} aria-hidden />
        <span className="text-base font-semibold text-[#2563eb]">Chai Reader</span>
      </Link>
      <div className="hidden md:flex">
        <Sidebar />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav />
        {children}
      </div>
    </div>
  );
}
