"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import AuthCard from "./AuthCard";
import { authButtonClass, authInputClass } from "./AuthShell";

/** Formulir lupa password (tampilan saja). */
export default function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <AuthCard
      title="Lupa password"
      description="Masukkan email akunmu. Kami akan mengirim tautan untuk membuat password baru."
    >
      {sent ? (
        <p role="status" className="rounded-[14px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
          Jika email terdaftar, tautan reset password sudah dikirim. Periksa kotak masuk emailmu.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="mb-2.5 block text-sm font-semibold text-(--text-heading)">Email</span>
            <div className="group relative">
              <Mail className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-(--text-muted) transition-colors group-focus-within:text-(--color-primary)" />
              <input name="email" type="email" required autoComplete="email" placeholder="Masukkan email" className={authInputClass} />
            </div>
          </label>
          <button type="submit" className={authButtonClass}>Kirim tautan</button>
        </form>
      )}

      <Link href="/signin" className="mt-6 block text-center text-sm font-medium text-(--text-caption) hover:text-(--color-primary)">
        Kembali ke halaman masuk
      </Link>
    </AuthCard>
  );
}
