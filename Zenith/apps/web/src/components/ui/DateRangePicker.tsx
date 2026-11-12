"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { DatePicker } from "./DatePicker";

export interface DateRangePickerProps {
  label?: string;
  startValue?: string;
  endValue?: string;
  onStartChange?: (value: string) => void;
  onEndChange?: (value: string) => void;
  startPlaceholder?: string;
  endPlaceholder?: string;
  disabled?: boolean;
  helperText?: string;
  error?: string;
  sizeVariant?: "sm" | "md" | "lg";
  className?: string;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  label,
  startValue,
  endValue,
  onStartChange,
  onEndChange,
  startPlaceholder = "Tanggal mulai",
  endPlaceholder = "Tanggal selesai",
  disabled,
  helperText,
  error,
  sizeVariant = "lg",
  className = "",
}) => (
  <div className={`w-full flex flex-col gap-1.5 ${className}`}>
    {label && (
      <span className="text-xs sm:text-sm font-bold text-slate-700 dark:text-fg-secondary select-none">
        {label}
      </span>
    )}
    <div className="flex items-center gap-2 sm:gap-3 w-full">
      <div className="flex-1">
        {/* Tanggal selesai membatasi pilihan tanggal mulai, dan sebaliknya */}
        <DatePicker
          value={startValue}
          onValueChange={onStartChange}
          placeholder={startPlaceholder}
          maxDate={endValue}
          disabled={disabled}
          sizeVariant={sizeVariant}
          error={error ? " " : undefined}
        />
      </div>
      <ArrowRight className="w-4 h-4 text-slate-400 dark:text-fg-muted shrink-0" />
      <div className="flex-1">
        <DatePicker
          value={endValue}
          onValueChange={onEndChange}
          placeholder={endPlaceholder}
          minDate={startValue}
          disabled={disabled}
          sizeVariant={sizeVariant}
          error={error ? " " : undefined}
        />
      </div>
    </div>
    {error ? (
      <span className="text-xs font-semibold text-red-500 dark:text-red-400">{error}</span>
    ) : helperText ? (
      <span className="text-xs font-medium text-slate-500 dark:text-fg-muted">{helperText}</span>
    ) : null}
  </div>
);
