"use client"

import Link from "next/link"
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button, Checkbox, Divider, Input } from "@/components/ui"

export default function SignInPage() {
  const [show, setShow] = useState(false)
  return (
    <AuthLayout title="Masuk" subtitle="Masukkan email dan password untuk melanjutkan.">
      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="outline" fullWidth>
          Masuk dengan Google
        </Button>
        <Button variant="outline" fullWidth>
          Masuk dengan GitHub
        </Button>
      </div>
      <Divider label="atau" className="my-6" />
      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <Input label="Email" type="email" placeholder="nama@email.com" required />
        <Input
          label="Password"
          type={show ? "text" : "password"}
          placeholder="••••••••"
          required
          addon={
            <button type="button" onClick={() => setShow((s) => !s)} aria-label="Tampilkan">
              {show ? <EyeOff /> : <Eye />}
            </button>
          }
        />
        <div className="flex items-center justify-between">
          <Checkbox label="Ingat saya" />
          <Link href="/auth/forgot" className="text-sm font-semibold text-primary-600 hover:underline">
            Lupa password?
          </Link>
        </div>
        <Button type="submit" size="lg" fullWidth>
          Masuk
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-fg-2">
        Belum punya akun?{" "}
        <Link href="/auth/signup" className="font-semibold text-primary-600 hover:underline">
          Daftar
        </Link>
      </p>
    </AuthLayout>
  )
}
