"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, X, Settings, ArrowLeft } from "lucide-react";
import { AppLogo } from "../ui/AppLogo";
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

type SidebarMode = "operational" | "settings";

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

/* ─── Helpers ─────────────────────────────────────────────────────────── */

/* ─── Mobile Nav Item ─────────────────────────────────────────────────── */

const MobileItem: React.FC<{ item: NavItem; pathname: string; onNavigate: () => void }> = ({ item, pathname, onNavigate }) => {
  const childActive = anakAktif(pathname, item);
  const [open, setOpen] = useState(childActive);
  const Icon = item.icon;

  if (item.children?.length) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
            childActive
              ? "text-white bg-white/10 dark:bg-[rgba(59,130,246,0.10)] dark:text-[#60A5FA] dark:shadow-[0_0_18px_rgba(59,130,246,0.12)]"
              : "text-slate-300 hover:bg-white/10 hover:text-white dark:hover:bg-[rgba(59,130,246,0.06)]"
          }`}
          aria-expanded={open}
        >
          {Icon ? <Icon className="h-5 w-5 flex-shrink-0" /> : null}
          <span className="flex-1 text-left">{item.label}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open ? (
          <div className="ml-5 mt-1 space-y-1 border-l border-white/10 pl-4 dark:border-line">
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href!}
                onClick={onNavigate}
                aria-current={itemAktif(pathname, child) ? "page" : undefined}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  itemAktif(pathname, child)
                    ? "text-white bg-white/10 dark:bg-[rgba(59,130,246,0.10)] dark:text-[#60A5FA] dark:shadow-[0_0_18px_rgba(59,130,246,0.12)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5 dark:hover:bg-[rgba(59,130,246,0.06)]"
                }`}
              >
                {child.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <Link
      href={item.href!}
      onClick={onNavigate}
      aria-current={itemAktif(pathname, item) ? "page" : undefined}
      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
        itemAktif(pathname, item)
          ? "bg-gradient-to-r from-[#0544cc] to-[#2563eb] text-white shadow-md shadow-blue-950/20 border border-blue-400/40 dark:shadow-[0_0_18px_rgba(59,130,246,0.3)] dark:border-blue-500/50"
          : "text-slate-300 hover:bg-white/10 hover:text-white dark:hover:bg-[rgba(59,130,246,0.06)]"
      }`}
    >
      {Icon ? <Icon className="h-5 w-5 flex-shrink-0" /> : null}
      <span>{item.label}</span>
    </Link>
  );
};

/* ─── Mobile Nav Panel ────────────────────────────────────────────────── */

const MobileNavPanel: React.FC<{
  groups: NavGroup[];
  pathname: string;
  onNavigate: () => void;
  isVisible: boolean;
}> = ({ groups, pathname, onNavigate, isVisible }) => (
  <div
    className={`transition-all duration-250 ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none absolute inset-x-0 px-3"
    }`}
  >
    {groups.map((group, index) => (
      <div key={group.group ?? index} className="mb-5 space-y-1">
        {group.group ? <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wide text-blue-300/60">{group.group}</p> : null}
        {group.items.map((item) => <MobileItem key={item.label} item={item} pathname={pathname} onNavigate={onNavigate} />)}
      </div>
    ))}
  </div>
);

/* ─── Main Component ──────────────────────────────────────────────────── */

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname() || "/dashboard";
  // Menu disaring menurut izin pemakai; yang tidak boleh dibuka tidak digambar.
  const { operasional, pengaturan, ekstra } = useNavAccess();
  const [mode, setMode] = useState<SidebarMode>(() => modeUntuk(pathname));
  const navRef = useRef<HTMLElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<Element | null>(null);

  // Sync mode saat URL berubah
  useEffect(() => {
    setMode(modeUntuk(pathname));
  }, [pathname]);

  // Panel Operasional dan Pengaturan berbagi satu area scroll, sama seperti di
  // sidebar desktop — direset ke atas tiap kali mode berganti.
  useEffect(() => { navRef.current?.scrollTo({ top: 0 }); }, [mode])

  useEffect(() => {
    if (!isOpen) return;
    // Dialog ini bertanda role="dialog" aria-modal="true", jadi seharusnya
    // menjebak fokus dan tidak membiarkan Tab meloncat ke konten di baliknya.
    // Sebelum ini cuma Escape yang ditangani — cukup untuk mouse, tapi pemakai
    // keyboard atau pembaca layar bisa tersasar ke belakang overlay.
    triggerRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const focusables = () =>
      Array.from(asideRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])

    // Fokus awal jatuh ke tombol tutup, bukan link pertama — supaya pemakai
    // keyboard langsung tahu cara menutup drawer sebelum menjelajah menu.
    requestAnimationFrame(() => focusables()[0]?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { onClose(); return }
      if (event.key !== "Tab") return
      const items = focusables()
      if (items.length === 0) return
      const first = items[0], last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
      // Fokus dikembalikan ke tombol yang membuka drawer, bukan hilang ke <body>.
      if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus()
    }
  }, [isOpen, onClose]);

  const switchToSettings = useCallback(() => setMode("settings"), []);
  const switchToOperational = useCallback(() => setMode("operational"), []);

  const modeAnnouncement = mode === "settings" ? "Menu Pengaturan ditampilkan" : "Menu Operasional ditampilkan"

  const DashboardIcon = DASHBOARD_ITEM.icon!;

  return (
    <div className={`fixed inset-0 z-[80] lg:hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <button
        type="button"
        aria-label="Tutup menu"
        onClick={onClose}
        className={`absolute inset-0 bg-slate-950/45 backdrop-blur-[2px] transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
        tabIndex={isOpen ? 0 : -1}
      />
      <aside
        ref={asideRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        className={`absolute inset-y-0 left-0 flex w-[min(88vw,360px)] flex-col bg-gradient-to-b from-[#0a2540] via-[#09356b] to-[#041c38] text-white shadow-2xl transition-transform duration-300 dark:bg-none dark:bg-[var(--sidebar-bg)] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-blue-800/40 px-4 dark:border-line">
          <AppLogo lencana size="sm" showTagline={false} textColor="text-white" />
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white dark:hover:bg-[rgba(59,130,246,0.06)]" aria-label="Tutup menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable nav */}
        <span className="sr-only" role="status" aria-live="polite">{modeAnnouncement}</span>
        <nav ref={navRef} className="sidebar-scroll flex-1 overflow-y-auto overscroll-contain px-3 py-4 relative">
          {/* Dashboard — selalu tampil */}
          <div className="mb-4">
            <Link
              href={DASHBOARD_ITEM.href!}
              onClick={onClose}
              aria-current={itemAktif(pathname, DASHBOARD_ITEM) ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
                itemAktif(pathname, DASHBOARD_ITEM)
                  ? "bg-gradient-to-r from-[#0544cc] to-[#2563eb] text-white shadow-md shadow-blue-950/20 border border-blue-400/40 dark:shadow-[0_0_18px_rgba(59,130,246,0.3)] dark:border-blue-500/50"
                  : "text-slate-300 hover:bg-white/10 hover:text-white dark:hover:bg-[rgba(59,130,246,0.06)]"
              }`}
            >
              <DashboardIcon className="h-5 w-5 flex-shrink-0" />
              <span>{DASHBOARD_ITEM.label}</span>
            </Link>
          </div>

          {/* Item ekstra di luar Transaksi/Pengaturan (Dev-Timeline)
              — selalu tampil di kedua mode, sama seperti Dashboard. */}
          {ekstra.length > 0 && (
            <div className="mb-4 space-y-1">
              {ekstra.map((item) => (
                <MobileItem key={item.label} item={item} pathname={pathname} onNavigate={onClose} />
              ))}
            </div>
          )}

          {/* Tombol kembali — hanya di mode settings */}
          {mode === "settings" && (
            <div className="mb-4">
              <button
                type="button"
                onClick={switchToOperational}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-3 text-sm font-semibold text-blue-300 hover:bg-white/10 hover:text-white transition-colors dark:hover:bg-[rgba(59,130,246,0.06)]"
              >
                <ArrowLeft className="h-4 w-4 flex-shrink-0" />
                <span>Kembali ke Operasional</span>
              </button>
            </div>
          )}

          {/* Panel Operasional */}
          <MobileNavPanel
            groups={operasional}
            pathname={pathname}
            onNavigate={onClose}
            isVisible={mode === "operational"}
          />

          {/* Tombol Pengaturan — di bawah menu Transaksi, hanya di mode operasional */}
          {mode === "operational" && (
            <div className="mt-4 pt-4 border-t border-white/10 dark:border-line">
              <button
                type="button"
                onClick={switchToSettings}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors dark:hover:bg-[rgba(59,130,246,0.06)]"
              >
                <Settings className="h-5 w-5 flex-shrink-0" />
                <span>Pengaturan</span>
              </button>
            </div>
          )}

          {/* Panel Pengaturan */}
          <MobileNavPanel
            groups={pengaturan}
            pathname={pathname}
            onNavigate={onClose}
            isVisible={mode === "settings"}
          />
        </nav>


      </aside>
    </div>
  );
};
