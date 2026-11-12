"use client"

import { useEffect, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"

import { CommandPalette } from "./CommandPalette"
import { Sidebar } from "./Sidebar"
import { Topbar } from "./Topbar"
import { Portal } from "@/components/ui/overlay/Portal"

const KEY = "nautica-sidebar-collapsed"

/** Kerangka admin persisten: sidebar gelap melayang + topbar transparan + area konten. */
export function AdminShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(KEY) === "1")
    } catch {}
  }, [])
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
  const toggle = () =>
    setCollapsed((c) => {
      try {
        localStorage.setItem(KEY, c ? "0" : "1")
      } catch {}
      return !c
    })

  return (
    <div className="flex min-h-screen gap-5 p-3 lg:p-5">
      <div className="hidden lg:block sticky top-5 h-[calc(100vh-2.5rem)] shrink-0">
        <Sidebar collapsed={collapsed} />
      </div>

      {mobileOpen && (
        <Portal>
          <div className="fixed inset-0 z-[80] lg:hidden">
            <div className="absolute inset-0 bg-fg/50 backdrop-blur-[2px]" onClick={() => setMobileOpen(false)} />
            <div className="absolute left-3 top-3 bottom-3 animate-slide-in">
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        </Portal>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onToggleCollapse={toggle}
          onOpenMobile={() => setMobileOpen(true)}
          onOpenSearch={() => setPaletteOpen(true)}
        />
        <main className="flex-1 pt-4">{children}</main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}
