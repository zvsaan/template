"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, UserRound } from "lucide-react";
import Checkbox from "@/components/ui/input/Checkbox";
import AuthShell, { authButtonClass, authInputClass } from "./AuthShell";
import PasswordField from "./PasswordField";

/**
 * Formulir masuk (tampilan saja). Hubungkan `handleSubmit` ke API
 * autentikasi milikmu; saat ini langsung diarahkan ke dashboard.
 */
export default function SignInForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    router.push("/");
  };

  return (
    <AuthShell>
      <p className="text-sm font-semibold text-(--color-primary)">Selamat datang kembali</p>
      <h1 className="mt-3 text-[30px] font-bold leading-tight tracking-[-0.035em] text-(--text-heading) sm:text-[36px]">
        Masuk ke akunmu
      </h1>
      <p className="mt-4 max-w-100 text-sm leading-6 text-(--text-caption)">
        Masukkan email dan password untuk melanjutkan ke dashboard.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5 sm:mt-9 sm:space-y-6">
        <label className="block">
          <span className="mb-2.5 block text-sm font-semibold text-(--text-heading)">Email</span>
          <div className="group relative">
            <UserRound className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-(--text-muted) transition-colors group-focus-within:text-(--color-primary)" />
            <input name="email" type="email" placeholder="Masukkan email" autoComplete="email" className={authInputClass} required />
          </div>
        </label>

        <PasswordField />

        <div className="flex items-center justify-between">
          <Checkbox label="Ingat saya" />
          <Link href="/forgot-password" className="text-sm font-medium text-(--color-primary) hover:underline">
            Lupa password?
          </Link>
        </div>

        <button type="submit" disabled={pending} className={authButtonClass}>
          <span>{pending ? "Memproses..." : "Masuk"}</span>
          {!pending && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-(--text-caption)">
        Belum punya akun?{" "}
        <Link href="/signup" className="font-semibold text-(--color-primary) hover:underline">
          Daftar
        </Link>
      </p>
    </AuthShell>
  );
}
