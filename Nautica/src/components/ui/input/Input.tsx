"use client"

import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from "react"
import { Eye, EyeOff, X } from "lucide-react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"

export type InputSize = "sm" | "md" | "lg"

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix">, Omit<FieldProps, "children" | "htmlFor"> {
  size?: InputSize
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  /** Elemen di kanan dalam field, mis. tombol kecil. */
  addon?: ReactNode
  /** Teks tetap di kiri/kanan, mis. "Rp" / "kg" / "@". */
  prefix?: ReactNode
  suffix?: ReactNode
  /** Tombol × untuk mengosongkan (butuh `value` + `onChange`). */
  clearable?: boolean
  /** Untuk `type="password"`: tombol lihat/sembunyikan (default aktif). */
  passwordToggle?: boolean
  shape?: "pill" | "rounded"
  /** Elemen luar yang menempel di kiri/kanan field (mis. "https://" atau tombol). */
  leftAddon?: ReactNode
  rightAddon?: ReactNode
}

const sizes: Record<InputSize, string> = { sm: "h-9 text-sm", md: "h-11 text-sm", lg: "h-12 text-base" }

/** Style dasar dipakai juga oleh Select & Textarea supaya konsisten. */
export const controlBase =
  "w-full bg-surface border border-line-strong text-fg placeholder:text-fg-3 transition-colors focus-ring hover:border-primary-300 disabled:opacity-50 disabled:bg-surface-2"

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    info,
    hint,
    error,
    success,
    required,
    corner,
    size = "md",
    leftIcon,
    rightIcon,
    addon,
    prefix,
    suffix,
    clearable,
    passwordToggle = true,
    shape = "pill",
    leftAddon,
    rightAddon,
    className,
    id,
    type,
    value,
    onChange,
    ...rest
  },
  ref,
) {
  const autoId = useId()
  const inputId = id ?? autoId
  const [show, setShow] = useState(false)
  const isPw = type === "password"
  const hasLeft = !!(leftIcon || prefix)
  const hasRight = !!(rightIcon || addon || suffix || (clearable && value) || (isPw && passwordToggle))
  const pill = shape === "pill"
  const grouped = !!(leftAddon || rightAddon)
  const radius = grouped
    ? cn(
        leftAddon ? "rounded-l-none" : pill ? "rounded-l-full" : "rounded-l-xl",
        rightAddon ? "rounded-r-none" : pill ? "rounded-r-full" : "rounded-r-xl",
      )
    : pill
      ? "rounded-full"
      : "rounded-xl"
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      htmlFor={inputId}
    >
      <div className="flex items-stretch">
        {leftAddon && (
          <span
            className={cn(
              "inline-flex items-center border border-r-0 border-line-strong bg-surface-2 px-3.5 text-sm font-medium text-fg-2",
              pill ? "rounded-l-full" : "rounded-l-xl",
            )}
          >
            {leftAddon}
          </span>
        )}
        <div className="relative flex flex-1 items-center">
          {hasLeft && (
            <span className="pointer-events-none absolute left-4 flex items-center gap-1.5 text-sm font-semibold text-fg-3 [&>svg]:size-4">
              {leftIcon}
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            type={isPw && show ? "text" : type}
            value={value}
            onChange={onChange}
            aria-invalid={!!error}
            className={cn(
              controlBase,
              sizes[size],
              radius,
              "px-4",
              hasLeft && (leftIcon && prefix ? "pl-[4.25rem]" : "pl-11"),
              hasRight && "pr-12",
              error && "border-danger-500 focus-visible:ring-danger-500/20",
              success && "border-success-500 focus-visible:ring-success-500/20",
              className,
            )}
            {...rest}
          />
          {hasRight && (
            <span className="absolute right-3 flex items-center gap-1 text-fg-3 [&>svg]:size-4">
              {clearable && value ? (
                <button
                  type="button"
                  aria-label="Kosongkan"
                  onClick={() => onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>)}
                  className="rounded-full p-0.5 hover:bg-surface-2 hover:text-fg"
                >
                  <X />
                </button>
              ) : null}
              {isPw && passwordToggle && (
                <button
                  type="button"
                  aria-label={show ? "Sembunyikan" : "Tampilkan"}
                  onClick={() => setShow((s) => !s)}
                  className="rounded-full p-0.5 hover:bg-surface-2 hover:text-fg"
                >
                  {show ? <EyeOff /> : <Eye />}
                </button>
              )}
              {suffix && <span className="text-sm font-semibold">{suffix}</span>}
              {addon ?? rightIcon}
            </span>
          )}
        </div>
        {rightAddon && (
          <span
            className={cn(
              "inline-flex items-center border border-l-0 border-line-strong bg-surface-2 px-3.5 text-sm font-medium text-fg-2",
              pill ? "rounded-r-full" : "rounded-r-xl",
            )}
          >
            {rightAddon}
          </span>
        )}
      </div>
    </Field>
  )
})
