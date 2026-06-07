"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Home, Lightbulb, ListChecks } from "lucide-react";
import { clsx } from "clsx";

const navItems = [
  { href: "/", label: "总览", icon: Home },
  { href: "/holdings", label: "明细", icon: ListChecks },
  { href: "/analytics", label: "分析", icon: BarChart3 },
  { href: "/advice", label: "建议", icon: Lightbulb }
];

export function Navigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={clsx(mobile ? "grid grid-cols-4 gap-1" : "space-y-2")}>
      {navItems.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition",
              mobile && "flex-col gap-1 px-1 py-2 text-xs",
              active ? "bg-brand-100 text-brand-600" : "text-slate-500 hover:bg-slate-100 hover:text-slate-950"
            )}
          >
            <Icon className="h-5 w-5" aria-hidden />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
