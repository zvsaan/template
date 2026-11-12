"use client";

import React, { ReactNode, useMemo, useState } from "react";
import InputLabel from "./InputLabel";

type TooltipPlacement = "top" | "bottom" | "left" | "right";

interface CurrencyInputProps {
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
  name?: string;
  id?: string;
  className?: string;
  onChange?: (value: number) => void;
}

const formatIDRNumber = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(value);

const parseIDRNumber = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits ? Number(digits) : 0;
};

export default function CurrencyInput({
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
  name,
  id,
  className = "",
  onChange,
}: CurrencyInputProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value ?? internalValue;
  const displayValue = useMemo(
    () => (currentValue > 0 ? formatIDRNumber(currentValue) : ""),
    [currentValue]
  );
  const message = error ? errorText : success ? successText : hint;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseIDRNumber(event.target.value);

    if (value === undefined) {
      setInternalValue(next);
    }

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
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-(--text-caption)">
          Rp
        </span>
        <input
          id={id}
          name={name}
          inputMode="numeric"
          value={displayValue}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          onChange={handleChange}
          className={[
            "h-11 w-full rounded-lg border bg-white/70 py-2.5 pl-10 pr-4 text-sm shadow-theme-xs transition dark:bg-white/4",
            "text-(--text-heading) placeholder:text-gray-400 dark:placeholder:text-white/30",
            "focus:outline-none focus:ring-3",
            disabled ? "cursor-not-allowed bg-(--color-disabled-bg) text-(--color-disabled-text)" : "",
            stateRing,
          ].join(" ")}
        />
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
