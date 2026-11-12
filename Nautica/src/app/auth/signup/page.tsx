import Link from "next/link"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Button, Checkbox, Divider, Input } from "@/components/ui"

export default function SignUpPage() {
  return (
    <AuthLayout title="Daftar" subtitle="Buat akun baru dalam satu menit.">
      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="outline" fullWidth>
          Daftar dengan Google
        </Button>
        <Button variant="outline" fullWidth>
          Daftar dengan GitHub
        </Button>
      </div>
      <Divider label="atau" className="my-6" />
      <form className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Nama depan" required />
          <Input label="Nama belakang" />
        </div>
        <Input label="Email" type="email" required />
        <Input label="Password" type="password" required hint="Minimal 8 karakter." />
        <Checkbox
          label={
            <>
              Saya setuju dengan{" "}
              <a className="font-semibold text-primary-600" href="#">
                Syarat
              </a>{" "}
              &{" "}
              <a className="font-semibold text-primary-600" href="#">
                Privasi
              </a>
            </>
          }
        />
        <Button size="lg" fullWidth>
          Buat akun
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-fg-2">
        Sudah punya akun?{" "}
        <Link href="/auth/signin" className="font-semibold text-primary-600 hover:underline">
          Masuk
        </Link>
      </p>
    </AuthLayout>
  )
}
