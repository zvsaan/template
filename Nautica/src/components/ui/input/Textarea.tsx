"use client"

import { forwardRef, useId, type TextareaHTMLAttributes } from "react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"
import { controlBase } from "./Input"

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>, Omit<FieldProps, "children" | "htmlFor"> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, info, hint, error, success, required, corner, className, id, rows = 4, ...rest },
  ref,
) {
  const autoId = useId()
  const taId = id ?? autoId
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      htmlFor={taId}
    >
      <textarea
        ref={ref}
        id={taId}
        rows={rows}
        aria-invalid={!!error}
        className={cn(controlBase, "rounded-2xl px-4 py-3 text-sm resize-y", error && "border-danger-500", className)}
        {...rest}
      />
    </Field>
  )
})
