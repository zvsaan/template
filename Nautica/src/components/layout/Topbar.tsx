"use client"

import { Bell, ChevronDown, LogOut, Menu, Moon, PanelLeft, Search, Settings, Sun, UserCircle2 } from "lucide-react"

import { useTheme } from "@/components/providers/ThemeProvider"
import { Avatar } from "@/components/ui/avatar"
import { IconButton } from "@/components/ui/button"
import { Dropdown } from "@/components/ui/overlay"
import { NotificationDropdown } from "@/components/ui/notification"
import { notifications } from "@/data/notifications"

export interface TopbarProps {
  onToggleCollapse: () => void
  onOpenMobile: () => void
  onOpenSearch: () => void
}

/** Topbar transparan: tanpa garis, kontrol berbentuk pill putih melayang. */
export function Topbar({ onToggleCollapse, onOpenMobile, onOpenSearch }: TopbarProps) {
  const { theme, toggle } = useTheme()
  return (
    <header className="flex h-[76px] items-center gap-3">
      <IconButton aria-label="Buka menu" variant="surface" className="lg:hidden" onClick={onOpenMobile}>
        <Menu />
      </IconButton>
      <IconButton
        aria-label="Ciutkan sidebar"
        variant="surface"
        className="hidden lg:inline-flex"
        onClick={onToggleCollapse}
      >
        <PanelLeft />
      </IconButton>

      <button
        type="button"
        onClick={onOpenSearch}
        className="hidden md:flex h-12 w-[400px] items-center gap-2.5 rounded-full bg-surface pl-5 pr-2 text-left shadow-soft transition-shadow hover:shadow-card focus-ring"
      >
        <Search className="size-4 text-fg-3" />
        <span className="flex-1 text-sm text-fg-3">Cari halaman…</span>
        <kbd className="rounded-full bg-surface-2 px-2.5 py-1 text-[10px] font-bold text-fg-3">⌘K</kbd>
      </button>
      <IconButton aria-label="Cari" variant="surface" className="md:hidden" onClick={onOpenSearch}>
        <Search />
      </IconButton>

      <div className="ml-auto flex items-center gap-2">
        <IconButton aria-label="Ganti tema" variant="surface" onClick={toggle}>
          {theme === "dark" ? <Sun /> : <Moon />}
        </IconButton>
        <NotificationDropdown
          items={notifications}
          trigger={
            <IconButton aria-label="Notifikasi" variant="surface" dot>
              <Bell />
            </IconButton>
          }
        />
        <Dropdown
          align="right"
          trigger={
            <button className="flex h-12 items-center gap-2 rounded-full bg-surface pl-1.5 pr-3 shadow-soft transition-shadow hover:shadow-card focus-ring">
              <Avatar name="Dominica Selina" size="sm" />
              <span className="hidden text-sm font-bold sm:inline">Dominica</span>
              <ChevronDown className="hidden size-4 text-fg-3 sm:inline" />
            </button>
          }
          items={[
            { label: "Edit profil", icon: <UserCircle2 /> },
            { label: "Pengaturan", icon: <Settings /> },
            { divider: true, label: "" },
            { label: "Keluar", icon: <LogOut />, danger: true },
          ]}
        />
      </div>
    </header>
  )
}
