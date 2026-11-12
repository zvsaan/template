"use client"

import { useState } from "react"
import { Save, ShieldCheck } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { Button, Checkbox, useToast } from "@/components/ui"
import type { RoleRow } from "@/services/users"

/** Kode izin yang dikenal aplikasi — sama dengan `permission` di lib/nav-config.ts. */
const IZIN = [
  { kode: "proyek.lihat", label: "Lihat proyek", grup: "Aplikasi" },
  { kode: "klien.lihat", label: "Lihat klien", grup: "Aplikasi" },
  { kode: "pesanan.lihat", label: "Lihat pesanan", grup: "Aplikasi" },
  { kode: "pengaturan.lihat", label: "Buka pengaturan", grup: "Pengaturan" },
  { kode: "pengguna.lihat", label: "Kelola pengguna", grup: "Pengaturan" },
]

export function RoleMatrix({ roles }: { roles: RoleRow[] }) {
  const toast = useToast()
  const [matriks, setMatriks] = useState(() => Object.fromEntries(roles.map((r) => [r.id, new Set(r.izin)])))

  const punya = (roleId: string, kode: string) => matriks[roleId].has("*") || matriks[roleId].has(kode)
  const ubah = (roleId: string, kode: string) =>
    setMatriks((m) => {
      const next = new Set(m[roleId])
      if (next.has(kode)) next.delete(kode)
      else next.add(kode)
      return { ...m, [roleId]: next }
    })

  return (
    <div className="space-y-5">
      <ListHeader
        icon={ShieldCheck}
        title="Hak Akses"
        description="Menu disaring dari izin peran — menu tanpa izin tidak akan tampil."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Pengaturan" }, { label: "Hak Akses" }]}
        action={<Button size="sm" leftIcon={<Save className="h-3.5 w-3.5" />} onClick={() => toast.success("Hak akses tersimpan (demo)")}>Simpan</Button>}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {roles.map((r) => (
          <div key={r.id} className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-2xs dark:border-line dark:bg-surface">
            <p className="text-sm font-bold text-slate-900 dark:text-fg">{r.nama}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-fg-muted">{r.deskripsi}</p>
            <p className="mt-3 text-[11px] font-semibold text-blue-700 dark:text-blue-400">{r.jumlahPengguna} pengguna</p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/90 shadow-2xs dark:border-line dark:bg-surface">
        <table className="w-full text-sm">
          <thead className="bg-[var(--accent-50)] text-[11px] font-bold uppercase text-slate-600 dark:bg-surface-hover dark:text-fg-secondary">
            <tr>
              <th className="px-4 py-3 text-left">Izin</th>
              {roles.map((r) => (
                <th key={r.id} className="px-4 py-3 text-center">{r.nama}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-line">
            {IZIN.map((iz) => (
              <tr key={iz.kode}>
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-800 dark:text-fg">{iz.label}</p>
                  <p className="font-mono text-[11px] text-slate-400">{iz.kode}</p>
                </td>
                {roles.map((r) => (
                  <td key={r.id} className="px-4 py-3">
                    <div className="flex justify-center">
                      <Checkbox
                        aria-label={`${iz.label} untuk ${r.nama}`}
                        checked={punya(r.id, iz.kode)}
                        disabled={matriks[r.id].has("*")}
                        onChange={() => ubah(r.id, iz.kode)}
                      />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
