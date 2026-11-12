"use client"

import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react"

import { cn } from "@/lib/cn"
import type { ButtonProps } from "./Button"

export interface ButtonGroupProps {
  children: ReactNode
  /** Tumpuk vertikal. */
  vertical?: boolean
  className?: string
}

/** Menyatukan beberapa <Button> jadi satu grup menempel (sudut hanya di ujung). */
export function ButtonGroup({ children, vertical, className }: ButtonGroupProps) {
  const arr = Children.toArray(children).filter(isValidElement) as ReactElement<ButtonProps>[]
  return (
    <div role="group" className={cn("inline-flex", vertical ? "flex-col" : "flex-row", className)}>
      {arr.map((child, i) => {
        const first = i === 0,
          last = i === arr.length - 1
        return cloneElement(child, {
          key: i,
          shape: "square",
          className: cn(
            child.props.className,
            "rounded-none focus-visible:z-10",
            vertical
              ? cn(first && "rounded-t-xl", last && "rounded-b-xl", !first && "-mt-px")
              : cn(first && "rounded-l-xl", last && "rounded-r-xl", !first && "-ml-px"),
          ),
        })
      })}
    </div>
  )
}
