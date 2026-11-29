"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Home, LayoutGrid, Settings } from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/tools", label: "Tools", icon: LayoutGrid },
  { href: "/planner", label: "Planner", icon: CalendarCheck },
  { href: "/settings", label: "More", icon: Settings },
];

/** Compact bottom navigation for small screens, per the navigation spec. */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="bottom-nav"
      aria-label="Mobile"
    >
      <div className="bottom-nav-inner">
        {items.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="bottom-nav-item"
              style={active ? { color: "var(--brand)" } : undefined}
            >
              <Icon size={21} aria-hidden="true" />
              <span className="text-[11px] font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
