"use client"

import { AlertTriangle, RotateCcw } from "lucide-react"

import { Button, Card } from "@/components/ui"

/** Error boundary halaman admin — tetap di dalam shell, tawarkan coba lagi. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Card padding="lg" className="mx-auto mt-10 flex max-w-lg flex-col items-center text-center">
      <span className="mb-4 inline-flex size-16 items-center justify-center rounded-full bg-danger-50 text-danger-600 dark:bg-danger-500/15">
        <AlertTriangle className="size-7" />
      </span>
      <h2 className="text-xl font-bold">Terjadi kesalahan</h2>
      <p className="mt-1 text-sm text-fg-3">{error.message || "Sesuatu tidak berjalan semestinya."}</p>
      {error.digest && (
        <code className="mt-2 rounded bg-surface-2 px-2 py-0.5 text-[11px] text-fg-3">{error.digest}</code>
      )}
      <Button className="mt-6" leftIcon={<RotateCcw className="size-4" />} onClick={reset}>
        Coba lagi
      </Button>
    </Card>
  )
}
