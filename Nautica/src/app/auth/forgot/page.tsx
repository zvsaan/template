import Link from "next/link"

import { AuthLayout } from "@/components/layout/AuthLayout"
import { Alert, Button, Input } from "@/components/ui"

export default function ForgotPage() {
  return (
    <AuthLayout title="Lupa password" subtitle="Kami akan mengirim tautan reset ke email kamu.">
      <Alert tone="info" className="mb-5">
        Tautan berlaku 30 menit setelah dikirim.
      </Alert>
      <form className="flex flex-col gap-4">
        <Input label="Email" type="email" placeholder="nama@email.com" required />
        <Button size="lg" fullWidth>
          Kirim tautan reset
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-fg-2">
        <Link href="/auth/signin" className="font-semibold text-primary-600 hover:underline">
          ← Kembali ke halaman masuk
        </Link>
      </p>
    </AuthLayout>
  )
}
