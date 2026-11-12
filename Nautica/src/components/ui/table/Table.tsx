import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react"

import { cn } from "@/lib/cn"

export function Table({
  className,
  wrapperClassName,
  ...rest
}: HTMLAttributes<HTMLTableElement> & { wrapperClassName?: string }) {
  return (
    <div className={cn("w-full overflow-x-auto rounded-[var(--radius-card)] bg-surface", wrapperClassName)}>
      <table className={cn("w-full text-sm", className)} {...rest} />
    </div>
  )
}
export function THead({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn("bg-surface-2 text-xs uppercase tracking-wide text-fg-3", className)} {...rest} />
}
export function TBody({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn("divide-y divide-line", className)} {...rest} />
}
export function TR({
  className,
  hoverable = true,
  ...rest
}: HTMLAttributes<HTMLTableRowElement> & { hoverable?: boolean }) {
  return <tr className={cn(hoverable && "transition-colors hover:bg-surface-2/60", className)} {...rest} />
}
export function TH({ className, ...rest }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={cn("px-5 py-3 text-left font-bold", className)} {...rest} />
}
export function TD({ className, ...rest }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("px-5 py-3.5 align-middle text-fg", className)} {...rest} />
}
