"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, UserRound } from "lucide-react";
import Checkbox from "@/components/ui/input/Checkbox";
import AuthShell, { authButtonClass, authInputClass } from "./AuthShell";
import PasswordField from "./PasswordField";

/** Formulir daftar (tampilan saja). Hubungkan `handleSubmit` ke API milikmu. */
export default function SignUpForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    router.push("/");
  };

  return (
    <AuthShell>
      <p className="text-sm font-semibold text-(--color-primary)">Mulai sekarang</p>
      <h1 className="mt-3 text-[30px] font-bold leading-tight tracking-[-0.035em] text-(--text-heading) sm:text-[36px]">
        Buat akun baru
      </h1>
      <p className="mt-4 max-w-100 text-sm leading-6 text-(--text-caption)">
        Lengkapi data di bawah untuk membuat akun.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2.5 block text-sm font-semibold text-(--text-heading)">Nama depan</span>
            <div className="group relative">
              <UserRound className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-(--text-muted) transition-colors group-focus-within:text-(--color-primary)" />
              <input name="firstName" placeholder="Nama depan" autoComplete="given-name" className={authInputClass} required />
            </div>
          </label>
          <label className="block">
            <span className="mb-2.5 block text-sm font-semibold text-(--text-heading)">Nama belakang</span>
            <div className="group relative">
              <UserRound className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-(--text-muted) transition-colors group-focus-within:text-(--color-primary)" />
              <input name="lastName" placeholder="Nama belakang" autoComplete="family-name" className={authInputClass} />
            </div>
          </label>
        </div>

        <label className="block">
          <span className="mb-2.5 block text-sm font-semibold text-(--text-heading)">Email</span>
          <div className="group relative">
            <Mail className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-(--text-muted) transition-colors group-focus-within:text-(--color-primary)" />
            <input name="email" type="email" placeholder="Masukkan email" autoComplete="email" className={authInputClass} required />
          </div>
        </label>

        <PasswordField placeholder="Buat password" autoComplete="new-password" />

        <Checkbox label="Saya menyetujui Syarat & Ketentuan serta Kebijakan Privasi" />

        <button type="submit" disabled={pending} className={authButtonClass}>
          <span>{pending ? "Memproses..." : "Daftar"}</span>
          {!pending && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-(--text-caption)">
        Sudah punya akun?{" "}
        <Link href="/signin" className="font-semibold text-(--color-primary) hover:underline">
          Masuk
        </Link>
      </p>
    </AuthShell>
  );
}
