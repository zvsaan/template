"use client";

import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { HorizontalMenu } from "./HorizontalMenu";
import { BottomBar } from "./BottomBar";
import { CommandPalette } from "./CommandPalette";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { MotivationalQuote } from "../ui/MotivationalQuote";
import { APP_CONFIG } from "@/lib/app-config";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { NavAccessProvider } from "./NavAccess";
import { TabHalamanBar } from "./TabHalamanBar";

export interface AppLayoutProps {
  children: React.ReactNode;
  /** Sembunyikan footer sepenuhnya. Dipakai halaman anak seperti Tambah, Edit, dan
   *  Preview: di sana user sedang mengisi data, jadi kalimat motivasi maupun baris
   *  hak cipta cuma memanjangkan halaman tanpa gunanya. Halaman daftar dan Dashboard
   *  tetap memakai footer lengkap. */
  hideFooter?: boolean;
  userName: string;
  userRole: string;
  /** Kode izin milik pemakai. Menu disaring dari daftar ini, sehingga yang tidak
   *  boleh dibuka memang tidak digambar. */
  permissions?: string[];
  isSuperAdmin?: boolean;
  /** Membuka halaman dengan sidebar sudah dalam keadaan menyempit.
   *
   *  Dipakai layar yang isinya memang melebar (mis. formulir dengan tabel
   *  rincian lebar) supaya ruang mendatarnya tidak habis dipakai menu. Hanya keadaan AWAL: pemakai tetap bisa membentangkannya lagi lewat
   *  tombol di Header, dan pilihannya tidak dipaksa balik menyempit. */
  sidebarCollapsed?: boolean;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children, userName, userRole, permissions = [], isSuperAdmin = false, hideFooter = false, sidebarCollapsed = false }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(sidebarCollapsed);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const { navLayout } = usePreferences();
  const isHorizontal = navLayout === "horizontal";

  return (
    <NavAccessProvider permissions={permissions} isSuperAdmin={isSuperAdmin}>
    <div className="app-shell min-h-screen bg-app-mesh text-slate-800 dark:text-fg font-sans flex relative overflow-x-clip">

      {!isHorizontal && (
        <div className="no-print contents">
          <Sidebar isCollapsed={isSidebarCollapsed} onToggleCollapse={() => setIsSidebarCollapsed((p) => !p)} />
        </div>
      )}

      <div
        className={`app-shell-content flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          isHorizontal ? "" : isSidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        <div className="no-print contents">
          <Header
            userName={userName}
            userRole={userRole}
            isSidebarCollapsed={isSidebarCollapsed}
            onToggleSidebarCollapse={isHorizontal ? undefined : () => setIsSidebarCollapsed((p) => !p)}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          />
        </div>

        {isHorizontal && (
          <div className="no-print contents">
            <HorizontalMenu />
          </div>
        )}

        <main className="app-shell-main flex-1 w-full max-w-[1440px] mx-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7 pb-28 lg:pb-8 relative z-10">
          <TabHalamanBar />
          {children}
        </main>

        {!hideFooter && (
          <footer className="no-print hidden lg:flex flex-col items-center gap-1 py-4 px-6 text-center text-xs text-slate-500 dark:text-fg-muted font-semibold border-t border-slate-200/60 dark:border-line z-10">
            <MotivationalQuote />
            <p>&copy; {new Date().getFullYear()} {APP_CONFIG.name} — {APP_CONFIG.tagline}.</p>
          </footer>
        )}
      </div>

      <div className="no-print contents">
        <BottomBar onOpenMenu={() => setIsMobileMenuOpen(true)} />
      </div>

      <MobileNavDrawer isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <CommandPalette />
    </div>
    </NavAccessProvider>
  );
};
