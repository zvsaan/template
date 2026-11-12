"use client"

import { forwardRef, useId, type SelectHTMLAttributes } from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"
import { controlBase } from "./Input"

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size">, Omit<FieldProps, "children" | "htmlFor"> {
  options: SelectOption[]
  placeholder?: string
  size?: "sm" | "md" | "lg"
  shape?: "pill" | "rounded"
}

const sizes = { sm: "h-9 text-sm", md: "h-11 text-sm", lg: "h-12 text-base" }

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    info,
    hint,
    error,
    success,
    required,
    corner,
    options,
    placeholder,
    size = "md",
    shape = "pill",
    className,
    id,
    ...rest
  },
  ref,
) {
  const autoId = useId()
  const selId = id ?? autoId
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      htmlFor={selId}
    >
      <div className="relative">
        <select
          ref={ref}
          id={selId}
          aria-invalid={!!error}
          className={cn(
            controlBase,
            sizes[size],
            shape === "pill" ? "rounded-full" : "rounded-xl",
            "appearance-none pl-4 pr-10 cursor-pointer",
            error && "border-danger-500",
            className,
          )}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 size-4 text-fg-3" />
      </div>
    </Field>
  )
})
