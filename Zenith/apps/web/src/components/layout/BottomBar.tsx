"use client";

import React, { type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useNavAccess } from "./NavAccess";

type BottomBarStyle = CSSProperties & { "--active-x"?: string };

export const BottomBar: React.FC<{ onOpenMenu: () => void }> = ({ onOpenMenu }) => {
  const pathname = usePathname() || "/dashboard";
  // Pintasan di bilah bawah ikut menyusut kalau menunya memang tidak boleh dibuka.
  const { bilahBawah: BOTTOM_NAV_ITEMS } = useNavAccess();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/") || (pathname === "/" && href === "/dashboard");

  const activeIndex = BOTTOM_NAV_ITEMS.findIndex((item) => isActive(item.href));
  const itemCount = BOTTOM_NAV_ITEMS.length + 1;
  const style: BottomBarStyle = activeIndex >= 0
    ? { "--active-x": `${((activeIndex + 0.5) / itemCount) * 100}%` }
    : {};
  const ActiveIcon = activeIndex >= 0 ? BOTTOM_NAV_ITEMS[activeIndex].icon : null;

  return (
    <nav aria-label="Menu bawah" className="lg:hidden fixed inset-x-0 bottom-0 z-40">
      <div
        className="mobile-bottom-bar-track relative grid h-[68px] items-center pb-[env(safe-area-inset-bottom)]"
        style={{ ...style, gridTemplateColumns: `repeat(${itemCount}, minmax(0, 1fr))` }}
      >
        <span
          aria-hidden="true"
          className={`mobile-bottom-bar pointer-events-none absolute inset-0 rounded-t-[28px] shadow-[0_-8px_28px_rgba(15,42,92,0.12)] dark:shadow-[0_-8px_28px_rgba(0,0,0,0.35)] ${
            activeIndex >= 0 ? "mobile-bottom-bar--notched" : ""
          }`}
          style={style}
        />

        {ActiveIcon && (
          <span className="mobile-bottom-bar-indicator pointer-events-none absolute z-20 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-gradient-to-br from-[#4964ff] to-[#1478e8] text-white shadow-[0_10px_24px_-5px_rgba(37,99,235,0.7)]">
            <ActiveIcon className="h-7 w-7" strokeWidth={2.4} />
          </span>
        )}

        {BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className="relative z-10 flex h-full min-w-0 items-center justify-center active:scale-90"
            >
              <span className={`flex h-8 w-8 items-center justify-center transition-opacity duration-200 ${active ? "opacity-0" : "opacity-100"}`}>
                <Icon className="h-6 w-6 text-slate-400 dark:text-fg-muted" strokeWidth={1.8} />
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Buka semua menu"
          className="relative z-10 flex h-full min-w-0 items-center justify-center text-slate-400 active:scale-90 dark:text-fg-muted"
        >
          <span className="flex h-8 w-8 items-center justify-center">
            <Menu className="h-6 w-6" strokeWidth={1.8} />
          </span>
        </button>
      </div>
    </nav>
  );
};
