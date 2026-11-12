"use client";

import React, { ReactNode, useMemo, useState } from "react";
import InputLabel from "./InputLabel";

type TooltipPlacement = "top" | "bottom" | "left" | "right";

interface NumberInputProps {
  value?: number;
  defaultValue?: number;
  label?: ReactNode;
  labelInfo?: ReactNode;
  labelInfoPlacement?: TooltipPlacement;
  placeholder?: string;
  hint?: string;
  error?: boolean;
  success?: boolean;
  errorText?: string;
  successText?: string;
  disabled?: boolean;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  suffix?: ReactNode;
  name?: string;
  id?: string;
  className?: string;
  ariaLabel?: string;
  onChange?: (value: number) => void;
}

const parseNumber = (value: string) => {
  const normalized = value.replace(/[^\d.-]/g, "");
  if (!normalized || normalized === "-" || normalized === ".") return 0;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
};

const clamp = (value: number, min?: number, max?: number) => {
  let next = value;
  if (typeof min === "number") next = Math.max(min, next);
  if (typeof max === "number") next = Math.min(max, next);
  return next;
};

export default function NumberInput({
  value,
  defaultValue = 0,
  label,
  labelInfo,
  labelInfoPlacement,
  placeholder = "0",
  hint,
  error = false,
  success = false,
  errorText,
  successText,
  disabled = false,
  required = false,
  min,
  max,
  step,
  suffix,
  name,
  id,
  className = "",
  ariaLabel,
  onChange,
}: NumberInputProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value ?? internalValue;
  const displayValue = useMemo(() => (Number(currentValue) || 0).toString(), [currentValue]);
  const message = error ? errorText : success ? successText : hint;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = clamp(parseNumber(event.target.value), min, max);
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };

  const stateRing = error
    ? "border-(--color-error,#ef4444) focus:ring-[rgba(239,68,68,0.15)] dark:border-rose-500/60"
    : success
    ? "border-(--color-emerald) focus:ring-[rgba(16,185,129,0.15)] dark:border-emerald-400/60"
    : "border-gray-200 focus:border-(--color-primary) focus:ring-(--color-primary)/15 dark:border-brand-500/25 dark:focus:border-(--color-primary) dark:focus:ring-(--color-primary)/15";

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
      <div className="relative">
        <input
          id={id}
          name={name}
          aria-label={ariaLabel}
          inputMode="decimal"
          value={displayValue === "0" ? "" : displayValue}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          min={min}
          max={max}
          step={step}
          onChange={handleChange}
          className={[
            "h-11 w-full rounded-lg border bg-white/70 py-2.5 pl-4 text-sm shadow-theme-xs transition dark:bg-white/[0.04]",
            suffix ? "pr-12" : "pr-4",
            "text-(--text-heading) placeholder:text-gray-400 dark:placeholder:text-white/30",
            "focus:outline-none focus:ring-3",
            disabled ? "cursor-not-allowed bg-(--color-disabled-bg) text-(--color-disabled-text)" : "",
            stateRing,
          ].join(" ")}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-(--text-caption)">
            {suffix}
          </span>
        )}
      </div>
      {message && (
        <p
          className={[
            "mt-1.5 text-xs",
            error ? "text-(--color-error,#ef4444)" : success ? "text-(--color-emerald)" : "text-(--text-caption)",
          ].join(" ")}
        >
          {message}
        </p>
      )}
    </div>
  );
}
