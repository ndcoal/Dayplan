"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const links = [
  { href: "/tools", label: "Tools" },
  { href: "/planner", label: "Planner" },
  { href: "/notes", label: "Notes" },
  { href: "/settings", label: "Settings" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { resolved, toggle } = useTheme();

  return (
    <header className="flex items-center justify-between gap-4">
      <Link href="/" className="flex items-center gap-3" aria-label="DayWise home">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 place-items-center rounded-2xl text-xl font-black text-white"
          style={{ background: "var(--brand)" }}
        >
          D
        </span>
        <span>
          <b className="text-xl tracking-tight">DayWise</b>
          <span className="muted block text-xs">Make every day count</span>
        </span>
      </Link>

      <nav className="flex items-center gap-1" aria-label="Main">
        <div className="hidden items-center gap-1 sm:flex">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="nav-link"
                style={active ? { background: "color-mix(in srgb, var(--accent) 12%, transparent)", color: "var(--brand)" } : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <button
          type="button"
          className="btn icon-btn"
          onClick={toggle}
          aria-label={resolved === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        >
          {resolved === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
}
