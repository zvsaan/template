"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/cn"
import { APP, NAV, type NavItem } from "@/lib/nav-config"
import { Avatar } from "@/components/ui/avatar"

export interface SidebarProps {
  collapsed?: boolean
  onNavigate?: () => void
  className?: string
}

function Tag({ kind }: { kind: "new" | "pro" }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
        kind === "new" ? "bg-accent-400/20 text-accent-300" : "bg-warning-500/20 text-warning-500",
      )}
    >
      {kind}
    </span>
  )
}

const isActive = (pathname: string, href?: string) => !!href && (pathname === href || pathname.startsWith(href + "/"))

function Item({
  item,
  collapsed,
  pathname,
  onNavigate,
}: {
  item: NavItem
  collapsed?: boolean
  pathname: string
  onNavigate?: () => void
}) {
  const childActive = item.children?.some((c) => isActive(pathname, c.href)) ?? false
  const active = isActive(pathname, item.href) || childActive
  const [open, setOpen] = useState(childActive)
  const [fly, setFly] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (childActive) setOpen(true)
  }, [childActive])
  // Item aktif digulir ke tampilan saat pertama dibuka (tanpa animasi supaya tidak mengganggu)
  useEffect(() => {
    if (active && !collapsed) ref.current?.scrollIntoView({ block: "nearest" })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!fly) return
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setFly(false)
    }
    document.addEventListener("mousedown", onDoc)
    return () => document.removeEventListener("mousedown", onDoc)
  }, [fly])

  const base = cn(
    "group relative flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[13.5px] font-semibold transition-all duration-200 focus-ring",
    collapsed && "justify-center px-0",
    active && !item.children
      ? "bg-brand-gradient text-white shadow-[0_12px_28px_-10px_rgb(59_108_255/0.9)]"
      : active
        ? cn("text-white", collapsed && "bg-white/10")
        : "text-white/60 hover:bg-white/[0.06] hover:text-white",
  )
  const icon = (
    <item.icon
      className={cn(
        "size-[18px] shrink-0 transition-colors",
        active ? "text-white" : "text-white/50 group-hover:text-white",
      )}
    />
  )

  if (!item.children) {
    return (
      <div ref={ref}>
        <Link href={item.href!} onClick={onNavigate} title={collapsed ? item.label : undefined} className={base}>
          {icon}
          {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
          {!collapsed && item.badge && <Tag kind={item.badge} />}
        </Link>
      </div>
    )
  }

  const children = (
    <ul className={cn("flex flex-col gap-0.5", !collapsed && "mt-1 mb-1 ml-[25px] border-l border-white/10 pl-3.5")}>
      {item.children.map((c) => {
        const a = isActive(pathname, c.href)
        return (
          <li key={c.href}>
            <Link
              href={c.href}
              onClick={() => {
                onNavigate?.()
                setFly(false)
              }}
              className={cn(
                "relative flex items-center justify-between rounded-xl px-3 py-1.5 text-[13px] transition-colors",
                a ? "font-semibold text-white" : "text-white/55 hover:text-white",
                collapsed && a && "bg-white/10",
              )}
            >
              {a && !collapsed && (
                <span className="absolute -left-[17px] top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-accent-400 shadow-[0_0_10px_rgb(34_200_255/0.9)]" />
              )}
              {c.label}
              {c.badge && <Tag kind={c.badge} />}
            </Link>
          </li>
        )
      })}
    </ul>
  )

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => (collapsed ? setFly((f) => !f) : setOpen((o) => !o))}
        title={collapsed ? item.label : undefined}
        className={base}
        aria-expanded={collapsed ? fly : open}
      >
        {icon}
        {!collapsed && <span className="flex-1 truncate text-left">{item.label}</span>}
        {!collapsed && item.badge && <Tag kind={item.badge} />}
        {!collapsed && (
          <ChevronDown className={cn("size-4 text-white/40 transition-transform", open && "rotate-180")} />
        )}
      </button>
      {!collapsed && open && children}
      {/* Flyout saat sidebar diciutkan: submenu muncul di samping */}
      {collapsed && fly && (
        <div className="absolute left-full top-0 z-50 ml-3 w-56 rounded-2xl bg-[#131c36] p-2 shadow-pop ring-1 ring-white/10 animate-fade-up">
          <p className="px-3 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
            {item.label}
          </p>
          {children}
        </div>
      )}
    </div>
  )
}

/** Sidebar GELAP melayang: panel navy dengan sudut bulat besar & margin dari tepi layar. */
export function Sidebar({ collapsed, onNavigate, className }: SidebarProps) {
  const pathname = usePathname()
  return (
    <aside
      className={cn(
        "relative flex h-full flex-col rounded-[var(--radius-panel)] bg-[#0f1730] text-white shadow-pop transition-[width] duration-300 dark:bg-[#0d1428] dark:ring-1 dark:ring-white/5",
        collapsed ? "w-[88px]" : "w-[272px]",
        className,
      )}
    >
      {/* Glow dekoratif — dibungkus supaya terpotong sudut bulat tanpa memotong flyout submenu */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <div className="absolute -top-24 -left-24 size-64 rounded-full bg-primary-500/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 size-72 rounded-full bg-indigo-500/25 blur-3xl" />
      </div>

      <div
        className={cn("relative flex h-[76px] shrink-0 items-center gap-3 px-6", collapsed && "justify-center px-0")}
      >
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient shadow-[0_10px_24px_-8px_rgb(59_108_255/0.9)]">
          <span className="text-lg font-extrabold leading-none">N</span>
        </span>
        {!collapsed && (
          <div className="leading-tight">
            <p className="text-lg font-extrabold tracking-tight">{APP.name}</p>
            <p className="text-[11px] font-medium text-white/45">{APP.tagline}</p>
          </div>
        )}
      </div>

      <nav className="relative flex-1 overflow-y-auto px-4 pb-4 scrollbar-none">
        {NAV.map((g) => (
          <div key={g.title} className="mb-5">
            {!collapsed && (
              <p className="mb-2 px-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">{g.title}</p>
            )}
            {collapsed && <div className="mx-auto mb-2 h-px w-8 bg-white/10" />}
            <ul className="flex flex-col gap-0.5">
              {g.items.map((it) => (
                <li key={it.label}>
                  <Item item={it} collapsed={collapsed} pathname={pathname} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div
        className={cn(
          "relative m-3 flex shrink-0 items-center gap-3 rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10",
          collapsed && "justify-center",
        )}
      >
        <Avatar name="Dominica Selina" size="sm" status="online" />
        {!collapsed && (
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-bold">Dominica S.</p>
            <p className="truncate text-[11px] text-white/45">Super Admin</p>
          </div>
        )}
      </div>
    </aside>
  )
}
