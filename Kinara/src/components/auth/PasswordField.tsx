"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { authInputClass } from "./AuthShell";

export default function PasswordField({
  label = "Password",
  name = "password",
  placeholder = "Masukkan password",
  autoComplete = "current-password",
}: {
  label?: string;
  name?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="block">
      <span className="mb-2.5 block text-sm font-semibold text-(--text-heading)">{label}</span>
      <div className="group relative">
        <LockKeyhole className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-(--text-muted) transition-colors group-focus-within:text-(--color-primary)" />
        <input
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`${authInputClass} pr-12`}
          required
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-(--text-muted) transition-colors hover:text-(--text-heading)"
          aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
        >
          {visible ? <EyeOff className="h-4.75 w-4.75" /> : <Eye className="h-4.75 w-4.75" />}
        </button>
      </div>
    </label>
  );
}
