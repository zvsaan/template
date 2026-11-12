"use client"
import { createContext, useContext, useMemo } from "react"

import {
  DASHBOARD_ITEM, OPERATIONAL_NAV, SETTINGS_NAV, TOP_EXTRA_ITEMS, saringNav,
  type NavGroup, type NavItem,
} from "@/lib/nav-config"

/** Izin pemakai dibagikan ke seluruh komponen menu lewat satu tempat.
 *
 *  Sidebar, laci ponsel, menu mendatar, bilah bawah, dan palet perintah semuanya
 *  menampilkan susunan menu yang sama. Kalau masing-masing menyaring sendiri,
 *  cepat atau lambat salah satunya ketinggalan dan memunculkan menu yang
 *  sebenarnya tidak boleh dibuka. */
interface IsiNavAccess {
  permissions: string[]
  isSuperAdmin: boolean
}

const KonteksNavAccess = createContext<IsiNavAccess | null>(null)

export function NavAccessProvider({ permissions, isSuperAdmin, children }: IsiNavAccess & { children: React.ReactNode }) {
  const nilai = useMemo(() => ({ permissions, isSuperAdmin }), [permissions, isSuperAdmin])
  return <KonteksNavAccess.Provider value={nilai}>{children}</KonteksNavAccess.Provider>
}

/** Susunan menu yang sudah disaring. Tanpa provider — mis. pratinjau komponen
 *  yang berdiri sendiri — seluruh menu ditampilkan; penjagaan sebenarnya tetap
 *  ada di halaman dan API, jadi ini tidak membuka apa pun. */
export function useNavAccess() {
  const konteks = useContext(KonteksNavAccess)

  return useMemo(() => {
    const boleh = (permission?: string) => {
      if (!permission) return true
      if (!konteks) return true
      if (konteks.isSuperAdmin) return true
      return konteks.permissions.includes(permission)
    }

    const operasional = saringNav(OPERATIONAL_NAV, boleh)
    const pengaturan = saringNav(SETTINGS_NAV, boleh)
    // Item ekstra (Dev-Timeline) disaring izin juga — digambar terpisah oleh
    // Sidebar dan laci ponsel, jadi tidak ikut tersaring lewat saringNav.
    const ekstra = TOP_EXTRA_ITEMS.filter(item => boleh(item.permission))
    const semua: NavGroup[] = [{ items: [DASHBOARD_ITEM, ...ekstra] }, ...operasional, ...pengaturan]

    const ratakan = (items: NavItem[], induk?: string): { label: string; href: string }[] =>
      items.flatMap((item) => [
        ...(item.href ? [{ label: induk ? `${induk} / ${item.label}` : item.label, href: item.href }] : []),
        ...(item.children ? ratakan(item.children, item.label) : []),
      ])

    const kumpulkanBawah = (items: NavItem[], induk?: NavItem): { label: string; href: string; icon: NonNullable<NavItem["icon"]> }[] =>
      items.flatMap((item) => [
        ...(item.bottomBar && item.href && item.icon ? [{ label: induk?.label ?? item.label, href: item.href, icon: item.icon }] : []),
        ...(item.children ? kumpulkanBawah(item.children, item) : []),
      ])

    return {
      boleh,
      ekstra,
      operasional,
      pengaturan,
      semua,
      datar: ratakan(semua.flatMap((g) => g.items)),
      bilahBawah: kumpulkanBawah(semua.flatMap((g) => g.items)),
    }
  }, [konteks])
}
