"use client"

import { useEffect, useState, type ReactNode } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/cn"

export interface CarouselProps {
  slides: ReactNode[]
  /** ms; 0 = tidak auto. */
  autoPlay?: number
  showDots?: boolean
  showArrows?: boolean
  className?: string
  /** Rasio tinggi, mis. "aspect-video". */
  aspect?: string
}

export function Carousel({
  slides,
  autoPlay = 0,
  showDots = true,
  showArrows = true,
  className,
  aspect = "aspect-[16/7]",
}: CarouselProps) {
  const [i, setI] = useState(0)
  const n = slides.length
  const go = (d: number) => setI((x) => (x + d + n) % n)
  useEffect(() => {
    if (!autoPlay) return
    const t = setInterval(() => go(1), autoPlay)
    return () => clearInterval(t)
  }, [autoPlay, n]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={cn("group relative overflow-hidden rounded-[var(--radius-card)]", aspect, className)}>
      <div
        className="flex h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${i * 100}%)` }}
      >
        {slides.map((s, k) => (
          <div key={k} className="h-full w-full shrink-0">
            {s}
          </div>
        ))}
      </div>
      {showArrows && n > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Sebelumnya"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full bg-white/90 text-fg shadow-card opacity-0 transition-opacity group-hover:opacity-100"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Berikutnya"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full bg-white/90 text-fg shadow-card opacity-0 transition-opacity group-hover:opacity-100"
          >
            <ChevronRight className="size-5" />
          </button>
        </>
      )}
      {showDots && n > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {slides.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Slide ${k + 1}`}
              className={cn("h-2 rounded-full transition-all", k === i ? "w-6 bg-white" : "w-2 bg-white/50")}
            />
          ))}
        </div>
      )}
    </div>
  )
}
