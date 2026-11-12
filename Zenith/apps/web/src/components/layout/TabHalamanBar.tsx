"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { grupTabUntuk } from "@/lib/nav-config"
import { useNavAccess } from "./NavAccess"

/** Tab di atas halaman yang punya beberapa sudut pandang — mis. Pesanan dan
 *  Invoice (lihat GRUP_TAB). Tab yang belum dibangun bergaris putus dengan label
 *  "Segera".
 *
 *  Tiap tab halaman tersendiri, jadi bar ini digambar sekali di AppLayout dan
 *  halamannya tidak perlu tahu bahwa ia bagian dari sebuah grup. Tab yang tidak
 *  boleh dibuka pemakai tidak digambar; bila yang tersisa hanya satu, bar
 *  disembunyikan sekalian — satu tab tidak menawarkan pilihan apa pun. */
export function TabHalamanBar() {
  const pathname = usePathname()
  const { boleh } = useNavAccess()

  const temu = grupTabUntuk(pathname)
  if (!temu) return null

  const tabs = temu.grup.tabs.filter(t => boleh(t.permission))
  if (tabs.length < 2) return null

  return (
    <nav aria-label="Bagian halaman" className="no-print w-full max-w-7xl mx-auto mb-5 overflow-x-auto">
      <div className="flex gap-2 min-w-max">
        {tabs.map(tab => {
          if (tab.segera) {
            return (
              <span
                key={tab.href}
                title="Sedang disiapkan"
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 dark:border-line px-3.5 py-2 text-sm font-semibold text-slate-400 dark:text-fg-muted cursor-not-allowed"
              >
                {tab.label}
                <span className="rounded bg-slate-100 dark:bg-white/5 px-1.5 py-0.5 text-[10px] uppercase tracking-wide">Segera</span>
              </span>
            )
          }
          const aktif = tab === temu.aktif
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={aktif ? "page" : undefined}
              className={`inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                aktif
                  ? "bg-accent-600 text-white shadow-sm"
                  : "bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-line text-slate-600 dark:text-fg-muted hover:bg-slate-100 dark:hover:bg-white/10"
              }`}
            >
              {tab.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
