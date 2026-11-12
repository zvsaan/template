"use client"

import React from "react"

import { enterMaju } from "@/lib/enter-maju"

export interface KeyboardFormProps {
  /** Dipanggil saat Enter ditekan di isian TERAKHIR — biasanya sama dengan
   *  penangan tombol "Simpan". */
  onSubmit: () => void
  children: React.ReactNode
  className?: string
}

/** Pembungkus formulir yang membuat Enter memajukan kursor ke isian berikutnya,
 *  dan menyimpan hanya bila sudah berada di isian terakhir.
 *
 *  Perilakunya dipinjam dari aplikasi desktop lama: satu tangan di angka, satu
 *  jari di Enter, tanpa menyentuh mouse. Perpindahannya dikerjakan `enterMaju`
 *  yang sudah dipakai formulir pembelian dan pembayaran, jadi seluruh formulir
 *  di aplikasi ini berperilaku sama persis.
 *
 *  Tombol aksi sekunder di dalamnya (Hapus baris, Batal, Form Baru) ditandai
 *  `data-kbnav-skip` supaya rantai Enter tidak berhenti dan menekannya. */
export const KeyboardForm: React.FC<KeyboardFormProps> = ({ onSubmit, children, className }) => (
  <div data-kbform className={className} onKeyDown={enterMaju(() => onSubmit())}>
    {children}
  </div>
)

KeyboardForm.displayName = "KeyboardForm"
