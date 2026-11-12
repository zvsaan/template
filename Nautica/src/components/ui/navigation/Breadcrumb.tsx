import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

import { cn } from "@/lib/cn"

export interface Crumb {
  label: string
  href?: string
}

export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-1.5 text-sm", className)}>
      <Link href="/" className="text-fg-3 hover:text-primary-600">
        <Home className="size-4" />
      </Link>
      {items.map((c, i) => {
        const last = i === items.length - 1
        return (
          <span key={i} className="flex items-center gap-1.5">
            <ChevronRight className="size-3.5 text-fg-3" />
            {c.href && !last ? (
              <Link href={c.href} className="font-medium text-fg-2 hover:text-primary-600">
                {c.label}
              </Link>
            ) : (
              <span className={cn("font-semibold", last ? "text-fg" : "text-fg-2")}>{c.label}</span>
            )}
          </span>
        )
      })}
    </nav>
  )
}
