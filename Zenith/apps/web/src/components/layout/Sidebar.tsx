"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppLogo } from "../ui/AppLogo";
import { ChevronLeft, ChevronRight, ChevronDown, Settings, ArrowLeft } from "lucide-react";
import { APP_CONFIG } from "@/lib/app-config";
import {
  DASHBOARD_ITEM,
  itemAktif,
  anakAktif,
  modeUntuk,
  type NavItem,
  type NavGroup,
} from "@/lib/nav-config";
import { useNavAccess } from "./NavAccess";

/* ─── Types ───────────────────────────────────────────────────────────── */

export type SidebarMode = "operational" | "settings";

export interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  className?: string;
}

/* ─── Helpers ─────────────────────────────────────────────────────────── */

/* ─── Nav Item Component ──────────────────────────────────────────────── */

const SidebarNavItem: React.FC<{ item: NavItem; isCollapsed: boolean; pathname: string }> = ({ item, isCollapsed, pathname }) => {
  const hasChildren = !!item.children?.length;
  const activeChild = hasChildren && anakAktif(pathname, item);
  const [isOpen, setIsOpen] = useState(activeChild);
  const isActive = itemAktif(pathname, item);
  const Icon = item.icon;

  if (hasChildren) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          title={isCollapsed ? item.label : undefined}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer ${
            activeChild
              ? "text-white bg-white/10 dark:bg-[rgba(59,130,246,0.10)] dark:text-[#60A5FA] dark:shadow-[0_0_18px_rgba(59,130,246,0.12)]"
              : "text-slate-300 hover:bg-white/10 hover:text-white dark:hover:bg-[rgba(59,130,246,0.06)]"
          } ${isCollapsed ? "justify-center px-0" : ""}`}
        >
          {Icon && (
            <span className={`flex-shrink-0 ${activeChild ? "text-white dark:text-[#60A5FA]" : "text-slate-300"}`}>
              <Icon className="w-5 h-5" />
            </span>
          )}
          {!isCollapsed && (
            <>
              <span className="truncate flex-1 text-left">{item.label}</span>
              <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
            </>
          )}
        </button>
        {!isCollapsed && isOpen && (
          <div className="mt-1 ml-4 pl-4 border-l border-white/10 space-y-1">
            {item.children!.map((child) => (
              <Link
                key={child.href}
                href={child.href!}
                className={`block px-3 py-2 rounded-xl text-sm font-semibold transition-colors dark:border-l-2 dark:border-l-transparent ${
                  itemAktif(pathname, child)
                    ? "text-white bg-white/10 dark:bg-[rgba(59,130,246,0.10)] dark:text-[#60A5FA] dark:border-l-[#3B82F6] dark:shadow-[0_0_18px_rgba(59,130,246,0.12)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5 dark:hover:bg-[rgba(59,130,246,0.06)]"
                }`}
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href!}
      title={isCollapsed ? item.label : undefined}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
        isActive
          ? "bg-gradient-to-r from-[#0544cc] to-[#2563eb] text-white shadow-md shadow-blue-950/20 border border-blue-400/40 dark:shadow-[0_0_18px_rgba(59,130,246,0.3)] dark:border-blue-500/50"
          : "text-slate-300 hover:bg-white/10 hover:text-white dark:hover:bg-[rgba(59,130,246,0.06)]"
      } ${isCollapsed ? "justify-center px-0" : ""}`}
    >
      {Icon && (
        <span className={`flex-shrink-0 ${isActive ? "text-white dark:text-[#60A5FA]" : "text-slate-300"}`}>
          <Icon className="w-5 h-5" />
        </span>
      )}
      {!isCollapsed && <span className="truncate">{item.label}</span>}
    </Link>
  );
};

/* ─── Nav Panel (renders a list of groups with transition) ────────────── */

const NavPanel: React.FC<{
  groups: NavGroup[];
  isCollapsed: boolean;
  pathname: string;
  isVisible: boolean;
}> = ({ groups, isCollapsed, pathname, isVisible }) => (
  <div
    className={`space-y-4 transition-all duration-250 ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none absolute inset-x-0"
    }`}
  >
    {groups.map((group, groupIndex) => (
      <div key={group.group ?? groupIndex} className="space-y-2">
        {group.group && !isCollapsed && (
          <p className="px-3.5 text-[11px] font-bold uppercase tracking-wide text-blue-300/60">{group.group}</p>
        )}
        {group.items.map((item) => (
          <SidebarNavItem key={item.label} item={item} isCollapsed={isCollapsed} pathname={pathname} />
        ))}
      </div>
    ))}
  </div>
);

/* ─── Main Sidebar Component ──────────────────────────────────────────── */

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggleCollapse, className = "" }) => {
  const pathname = usePathname() || "/dashboard";
  // Menu disaring menurut izin pemakai; yang tidak boleh dibuka tidak digambar.
  const { operasional, pengaturan, ekstra } = useNavAccess();
  const [mode, setMode] = useState<SidebarMode>(() => modeUntuk(pathname));
  const prevPathnameRef = useRef(pathname);
  const navRef = useRef<HTMLElement>(null);

  // Panel Operasional dan Pengaturan berbagi satu area scroll. Tanpa ini, kalau
  // user sudah menggulir jauh ke bawah lalu berpindah mode, panel yang baru
  // muncul dalam keadaan tergulir juga — bisa mendarat di tengah daftar, bukan
  // dari atas.
  useEffect(() => { navRef.current?.scrollTo({ top: 0 }); }, [mode])

  // Auto-detect mode ketika navigasi ke halaman baru (misal klik link di CommandPalette)
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      const detected = modeUntuk(pathname);
      setMode(detected);
    }
  }, [pathname]);

  const switchToSettings = useCallback(() => setMode("settings"), []);
  const switchToOperational = useCallback(() => setMode("operational"), []);

  // Pembaca layar tidak punya cara lain untuk tahu seluruh isi menu baru saja
  // berganti total — URL tidak berubah dan fokus tidak berpindah, jadi
  // pergantian mode diumumkan lewat wilayah live tersembunyi ini.
  const modeAnnouncement = mode === "settings" ? "Menu Pengaturan ditampilkan" : "Menu Operasional ditampilkan"

  const DashboardIcon = DASHBOARD_ITEM.icon!;

  return (
    <aside
      className={`hidden lg:flex fixed top-0 left-0 bottom-0 z-40 flex-col justify-between transition-all duration-300 select-none bg-gradient-to-b from-[#0a2540] via-[#09356b] to-[#041c38] text-white shadow-2xl border-r border-blue-900/40 dark:bg-none dark:bg-[var(--sidebar-bg)] dark:border-r dark:border-[var(--line)] dark:shadow-none ${
        isCollapsed ? "w-20" : "w-64"
      } ${className}`}
    >
      {/* ── Logo ── */}
      <div className="p-4 flex items-center justify-between border-b border-blue-800/40 dark:border-line h-20">
        {!isCollapsed ? (
          <div className="flex items-center gap-3 overflow-hidden">
            <AppLogo lencana size="sm" iconOnly={true} />
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-wide text-white leading-none">{APP_CONFIG.name}</span>
              <span className="text-[10px] text-blue-200 font-semibold tracking-tight mt-0.5">
                {APP_CONFIG.tagline}
              </span>
            </div>
          </div>
        ) : (
          <div className="mx-auto">
            <AppLogo lencana size="sm" iconOnly={true} />
          </div>
        )}
      </div>

      {/* ── Scrollable nav area ── */}
      <span className="sr-only" role="status" aria-live="polite">{modeAnnouncement}</span>
      <nav ref={navRef} className="sidebar-scroll flex-1 min-h-0 px-3 py-4 overflow-y-auto overscroll-contain relative">
        {/* Dashboard — selalu tampil di kedua mode */}
        <div className="mb-4">
          <Link
            href={DASHBOARD_ITEM.href!}
            title={isCollapsed ? DASHBOARD_ITEM.label : undefined}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
              itemAktif(pathname, DASHBOARD_ITEM)
                ? "bg-gradient-to-r from-[#0544cc] to-[#2563eb] text-white shadow-md shadow-blue-950/20 border border-blue-400/40 dark:shadow-[0_0_18px_rgba(59,130,246,0.3)] dark:border-blue-500/50"
                : "text-slate-300 hover:bg-white/10 hover:text-white dark:hover:bg-[rgba(59,130,246,0.06)]"
            } ${isCollapsed ? "justify-center px-0" : ""}`}
          >
            <span className={`flex-shrink-0 ${itemAktif(pathname, DASHBOARD_ITEM) ? "text-white dark:text-[#60A5FA]" : "text-slate-300"}`}>
              <DashboardIcon className="w-5 h-5" />
            </span>
            {!isCollapsed && <span className="truncate">{DASHBOARD_ITEM.label}</span>}
          </Link>
        </div>

        {/* Item ekstra di luar Transaksi/Pengaturan (Dev-Timeline)
            — selalu tampil di kedua mode, sama seperti Dashboard. */}
        {ekstra.length > 0 && (
          <div className="mb-4 space-y-1">
            {ekstra.map((item) => (
              <SidebarNavItem key={item.label} item={item} isCollapsed={isCollapsed} pathname={pathname} />
            ))}
          </div>
        )}

        {/* Tombol "← Kembali ke Operasional" — hanya tampil di mode settings */}
        {mode === "settings" && (
          <div className="mb-4">
            <button
              type="button"
              onClick={switchToOperational}
              title={isCollapsed ? "Kembali ke Operasional" : undefined}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer text-blue-300 hover:bg-white/10 hover:text-white ${
                isCollapsed ? "justify-center px-0" : ""
              }`}
            >
              <ArrowLeft className="w-4 h-4 flex-shrink-0" />
              {!isCollapsed && <span>Kembali ke Operasional</span>}
            </button>
          </div>
        )}

        {/* Panel Operasional */}
        <NavPanel
          groups={operasional}
          isCollapsed={isCollapsed}
          pathname={pathname}
          isVisible={mode === "operational"}
        />

        {/* Tombol "⚙ Pengaturan" — di bawah menu Transaksi, hanya tampil di mode operasional */}
        {mode === "operational" && (
          <div className="mt-4 pt-4 border-t border-white/10 dark:border-line">
            <button
              type="button"
              onClick={switchToSettings}
              title={isCollapsed ? "Pengaturan" : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer text-slate-300 hover:bg-white/10 hover:text-white dark:hover:bg-[rgba(59,130,246,0.06)] ${
                isCollapsed ? "justify-center px-0" : ""
              }`}
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span>Pengaturan</span>}
            </button>
          </div>
        )}

        {/* Panel Pengaturan */}
        <NavPanel
          groups={pengaturan}
          isCollapsed={isCollapsed}
          pathname={pathname}
          isVisible={mode === "settings"}
        />
      </nav>

      {/* ── Footer area ── */}
      <div className="p-3 border-t border-blue-800/40 dark:border-line bg-black/15">
        {/* Collapse toggle */}
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          aria-label={isCollapsed ? "Buka Sidebar" : "Tutup Sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ChevronLeft className="w-4 h-4" />
              <span>Sembunyikan Menu</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};
