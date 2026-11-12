"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail } from "lucide-react";

import { Alert, Button, Input, PageLoader } from "../ui";
import { DEMO_USER } from "@/lib/app-config";

/** Form masuk (demo). Hubungkan `handleSubmit` ke endpoint auth API saat
 *  backend siap; sekarang cukup memvalidasi isian lalu masuk ke dashboard. */
export const LoginForm: React.FC<{ className?: string }> = ({ className = "" }) => {
  const router = useRouter();
  const [email, setEmail] = useState<string>(DEMO_USER.email);
  const [password, setPassword] = useState("demo1234");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return setError("Silakan masukkan email");
    if (!password.trim()) return setError("Silakan masukkan password");

    setError("");
    setIsLoading(true);
    router.push("/dashboard");
  };

  return (
    <div className={`w-full ${className}`}>
      {isLoading && <PageLoader fullscreen label="Menyiapkan dashboard..." />}

      <div className="mb-7 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-fg">Login</h1>
        <p className="mt-2 text-base font-normal text-slate-400 dark:text-fg-muted">Masuk untuk melanjutkan ke dashboard.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <Alert variant="error" onClose={() => setError("")}>
            {error}
          </Alert>
        )}

        <Input
          label="Email"
          type="email"
          placeholder="nama@perusahaan.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="h-5 w-5 text-slate-600 dark:text-fg-muted" />}
          className="bg-white hover:bg-white focus:bg-white dark:bg-[var(--field-bg)]"
        />

        <Input
          label="Password"
          placeholder="Masukkan password"
          isPassword
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          leftIcon={<Lock className="h-5 w-5 text-slate-600 dark:text-fg-muted" />}
          className="bg-white hover:bg-white focus:bg-white dark:bg-[var(--field-bg)]"
        />

        <div className="flex items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600 dark:text-fg-muted">
            <input type="checkbox" className="h-3.5 w-3.5 rounded border-slate-300 accent-blue-600" />
            Ingat saya
          </label>
          <Link href="/forgot-password" className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400">
            Lupa password?
          </Link>
        </div>

        <div className="pt-1">
          <Button type="submit" variant="primary" size="md" fullWidth isLoading={isLoading} loadingText="Memproses...">
            Masuk
          </Button>
        </div>
      </form>
    </div>
  );
};
