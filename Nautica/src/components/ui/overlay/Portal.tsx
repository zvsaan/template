"use client"

import { useEffect, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"

/** Render anak ke <body> supaya overlay (modal/drawer/toast) selalu relatif ke layar,
 *  tidak "tertangkap" oleh ancestor yang punya transform/filter (mis. wrapper beranimasi). */
export function Portal({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  if (!mounted) return null
  return createPortal(children, document.body)
}
