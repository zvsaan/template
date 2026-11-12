"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ThemeToggleButton } from "@/components/common/ThemeToggleButton";
import Logo from "@/components/common/Logo";
import PaletteDropdown from "@/components/header/PaletteDropdown";
import UserDropdown from "@/components/header/UserDropdown";
import NotificationBell from "@/components/ui/notification/NotificationBell";
import { useToast } from "@/components/ui/toast/ToastContext";
import { useSidebar } from "@/context/SidebarContext";
import { searchablePages } from "@/config/navigation";
import { notifications } from "@/data/notifications";

const AppHeader: React.FC = () => {
  const [isApplicationMenuOpen, setApplicationMenuOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState("");
  const { isMobileOpen, toggleSidebar, toggleMobileSidebar } = useSidebar();
  const router = useRouter();
  const toast = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const searchResults = React.useMemo(() => {
    const query = globalQuery.trim().toLowerCase();
    if (!query) return [];
    return searchablePages.filter((item) => item.label.toLowerCase().includes(query)).slice(0, 6);
  }, [globalQuery]);

  const navigateFromSearch = (href: string) => {
    setGlobalQuery("");
    router.push(href);
  };

  const handleToggle = () => {
    if (window.innerWidth >= 1024) toggleSidebar();
    else toggleMobileSidebar();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === "Escape") {
        setGlobalQuery("");
        inputRef.current?.blur();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!searchRef.current?.contains(event.target as Node)) setGlobalQuery("");
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  return (
    <header className="sticky top-0 z-99999 flex w-full border-gray-200 bg-white/90 backdrop-blur-xl dark:border-slate-700/70 dark:bg-[#0f172a]/95 lg:border-b">
      <div className="flex grow flex-col items-center justify-between lg:flex-row lg:px-6">
        <div className="flex w-full items-center justify-between gap-2 border-b border-gray-200 px-3 py-3 dark:border-gray-800 sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-0 lg:py-4">
          <button
            className="z-99999 h-10 w-10 items-center justify-center rounded-lg border-gray-200 text-gray-500 transition-colors hover:border-(--color-primary) hover:bg-(--color-primary-light) hover:text-(--color-primary) dark:border-(--color-primary)/15 dark:text-gray-400 dark:hover:border-(--color-primary)/30 dark:hover:bg-(--color-primary)/10 dark:hover:text-(--color-primary) lg:flex lg:h-11 lg:w-11 lg:border"
            onClick={handleToggle}
            aria-label="Toggle Sidebar"
          >
            {isMobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6.22 7.28a.75.75 0 011.06-1.06L12 10.94l4.72-4.72a.75.75 0 111.06 1.06L13.06 12l4.72 4.72a.75.75 0 11-1.06 1.06L12 13.06l-4.72 4.72a.75.75 0 01-1.06-1.06L10.94 12 6.22 7.28z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M1 1a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H1.75A.75.75 0 011 1zm0 6a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H1.75A.75.75 0 011 7zm.75 5.25a.75.75 0 000 1.5h9a.75.75 0 000-1.5h-9z"
                  fill="currentColor"
                />
              </svg>
            )}
          </button>

          <div className="lg:hidden">
            <Logo />
          </div>

          <button
            onClick={() => setApplicationMenuOpen((v) => !v)}
            className="z-99999 flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 hover:bg-(--color-primary-light) hover:text-(--color-primary) dark:text-gray-400 dark:hover:bg-(--color-primary)/10 dark:hover:text-(--color-primary) lg:hidden"
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="6" cy="12" r="1.5" />
              <circle cx="12" cy="12" r="1.5" />
              <circle cx="18" cy="12" r="1.5" />
            </svg>
          </button>

          <div className="hidden lg:block">
            <div className="relative" ref={searchRef}>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                <svg
                  className="fill-gray-500 dark:fill-gray-400"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M3.04 9.37a6.33 6.33 0 1112.67 0 6.33 6.33 0 01-12.67 0zm6.33-7.83a7.83 7.83 0 104.98 13.88l2.82 2.82a.75.75 0 101.06-1.06l-2.82-2.82a7.83 7.83 0 00-6.04-12.82z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <input
                ref={inputRef}
                type="text"
                placeholder="Cari atau ketik perintah..."
                value={globalQuery}
                onChange={(event) => setGlobalQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && searchResults[0]) {
                    event.preventDefault();
                    navigateFromSearch(searchResults[0].href);
                  }
                }}
                aria-label="Cari halaman atau perintah"
                className="h-11 w-full rounded-lg border border-gray-200 bg-white/70 py-2.5 pl-12 pr-14 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-(--color-primary) focus:outline-hidden focus:ring-3 focus:ring-(--color-primary)/15 dark:border-(--color-primary)/15 dark:bg-white/[0.04] dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-(--color-primary)/50 xl:w-[420px]"
              />
              <span className="absolute right-2.5 top-1/2 inline-flex -translate-y-1/2 items-center gap-0.5 rounded-lg border border-gray-200 bg-gray-50 px-[7px] py-[4.5px] text-xs text-gray-500 dark:border-(--color-primary)/15 dark:bg-white/[0.04] dark:text-gray-400">
                <span>CTRL + </span>
                <span>K</span>
              </span>
              {globalQuery.trim() && (
                <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white p-1.5 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark">
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => navigateFromSearch(item.href)}
                        className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-white/[0.05]"
                      >
                        <span>{item.label}</span>
                        {item.parent && <span className="ml-auto text-xs text-gray-400">{item.parent}</span>}
                      </button>
                    ))
                  ) : (
                    <p className="px-3 py-2.5 text-sm text-gray-500 dark:text-gray-400">Tidak ada halaman yang cocok.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          className={`${
            isApplicationMenuOpen ? "flex" : "hidden"
          } w-full items-center justify-between gap-4 px-5 py-4 shadow-theme-md lg:flex lg:justify-end lg:px-0 lg:shadow-none`}
        >
          <div className="flex items-center gap-2 2xsm:gap-3">
            <ThemeToggleButton />
            <PaletteDropdown />
            <NotificationBell
              items={notifications}
              onMarkAllRead={() => toast.success("Semua notifikasi ditandai dibaca")}
              onItemClick={(n) => toast.info(n.message, n.title)}
            />
          </div>
          <UserDropdown />
        </div>
      </div>
    </header>
  );
};

export default AppHeader;