"use client";

import React, { ReactNode, useState } from "react";
import InputLabel from "./InputLabel";

type TooltipPlacement = "top" | "bottom" | "left" | "right";

interface TextareaProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  label?: ReactNode;
  labelInfo?: ReactNode;
  labelInfoPlacement?: TooltipPlacement;
  hint?: string;
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  disabled?: boolean;
  error?: boolean;
  required?: boolean;
  resize?: "none" | "vertical" | "horizontal" | "both";
  name?: string;
  id?: string;
  className?: string;
  onChange?: (value: string) => void;
}

const resizeMap = {
  none: "resize-none",
  vertical: "resize-y",
  horizontal: "resize-x",
  both: "resize",
};

const Textarea: React.FC<TextareaProps> = ({
  value,
  defaultValue,
  placeholder,
  label,
  labelInfo,
  labelInfoPlacement,
  hint,
  rows = 4,
  maxLength,
  showCount = false,
  disabled = false,
  error = false,
  required = false,
  resize = "vertical",
  name,
  id,
  className = "",
  onChange,
}) => {
  const [internal, setInternal] = useState(defaultValue ?? "");
  const current = value !== undefined ? value : internal;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const v = e.target.value;
    if (value === undefined) setInternal(v);
    onChange?.(v);
  };

  return (
    <div className={className}>
      {label && (
        <InputLabel
          htmlFor={id}
          label={label}
          required={required}
          tooltip={labelInfo}
          tooltipPlacement={labelInfoPlacement}
        />
      )}
      <textarea
        id={id}
        name={name}
        value={current}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        required={required}
        onChange={handleChange}
        className={[
          "w-full rounded-lg border bg-white/70 px-4 py-2.5 text-sm shadow-theme-xs transition dark:bg-white/[0.04]",
          "text-(--text-heading) placeholder:text-gray-400 dark:placeholder:text-white/30",
          "focus:outline-none focus:ring-3",
          resizeMap[resize],
          disabled ? "cursor-not-allowed bg-(--color-disabled-bg) text-(--color-disabled-text)" : "",
          error
            ? "border-(--color-error,#ef4444) focus:ring-[rgba(239,68,68,0.15)] dark:border-rose-500/60"
            : "border-gray-200 focus:border-(--color-primary) focus:ring-(--color-primary)/15 dark:border-brand-500/25 dark:focus:border-(--color-primary) dark:focus:ring-(--color-primary)/15",
        ].join(" ")}
      />
      <div className="mt-1.5 flex items-center justify-between">
        {hint ? (
          <p className={`text-xs ${error ? "text-(--color-error,#ef4444)" : "text-(--text-caption)"}`}>{hint}</p>
        ) : <span />}
        {showCount && maxLength && (
          <span className="text-xs text-(--text-muted)">{current.length}/{maxLength}</span>
        )}
      </div>
    </div>
  );
};

export default Textarea;
