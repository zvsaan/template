import { cn } from "@/lib/cn"

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl"
export type AvatarStatus = "online" | "offline" | "busy" | "away"

export interface AvatarProps {
  src?: string
  name: string
  size?: AvatarSize
  status?: AvatarStatus
  /** Bentuk: bulat (default) atau kotak bulat. */
  shape?: "circle" | "rounded"
  className?: string
}

const sizes: Record<AvatarSize, string> = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-xl",
}
const statusColor: Record<AvatarStatus, string> = {
  online: "bg-success-500",
  offline: "bg-fg-3",
  busy: "bg-danger-500",
  away: "bg-warning-500",
}
/** Warna latar deterministik dari nama, supaya inisial tiap orang konsisten. */
const palette = [
  "bg-primary-200 text-primary-800",
  "bg-accent-200 text-accent-600",
  "bg-success-100 text-success-600",
  "bg-warning-100 text-warning-600",
  "bg-danger-100 text-danger-600",
  "bg-info-100 text-info-600",
]

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("")
}

export function Avatar({ src, name, size = "md", status, shape = "circle", className }: AvatarProps) {
  const color = palette[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={name}
          className={cn("object-cover", sizes[size], shape === "circle" ? "rounded-full" : "rounded-xl")}
        />
      ) : (
        <span
          className={cn(
            "inline-flex items-center justify-center font-bold",
            sizes[size],
            shape === "circle" ? "rounded-full" : "rounded-xl",
            color,
          )}
        >
          {initials(name)}
        </span>
      )}
      {status && (
        <span
          className={cn("absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-surface", statusColor[status])}
        />
      )}
    </span>
  )
}

export interface AvatarGroupProps {
  people: { name: string; src?: string }[]
  max?: number
  size?: AvatarSize
  className?: string
}

/** Tumpukan avatar seperti di referensi ("+17"). */
export function AvatarGroup({ people, max = 4, size = "sm", className }: AvatarGroupProps) {
  const shown = people.slice(0, max)
  const rest = people.length - shown.length
  return (
    <div className={cn("flex items-center -space-x-2", className)}>
      {shown.map((p) => (
        <Avatar key={p.name} {...p} size={size} className="ring-2 ring-surface rounded-full" />
      ))}
      {rest > 0 && (
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-surface-2 text-fg-2 font-semibold ring-2 ring-surface",
            sizes[size],
          )}
        >
          +{rest}
        </span>
      )}
    </div>
  )
}
