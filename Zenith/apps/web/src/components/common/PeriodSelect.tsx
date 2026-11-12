"use client"

import { CalendarDays } from "lucide-react"

import { Select } from "@/components/ui"
import { PERIODE_OPTIONS, type Periode } from "@/lib/period"

/** Pemilih periode untuk toolbar tabel ("Bulan Ini", "Tahun Ini", ...). */
export function PeriodSelect({ value, onChange }: { value: Periode; onChange: (v: Periode) => void }) {
  return (
    <div className="w-44">
      <Select
        sizeVariant="sm"
        leftIcon={<CalendarDays className="h-4 w-4" />}
        options={PERIODE_OPTIONS}
        value={value}
        onChange={(v) => onChange(v as Periode)}
      />
    </div>
  )
}
