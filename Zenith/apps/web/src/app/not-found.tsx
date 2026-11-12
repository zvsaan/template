import Link from "next/link"
import { SearchX } from "lucide-react"

import { Button, ErrorState } from "@/components/ui"

export default function NotFound() {
  return (
    <ErrorState
      icon={SearchX}
      code="404"
      title="Halaman Tidak Ditemukan"
      description="Alamat yang kamu buka tidak ada atau sudah dipindahkan."
      action={
        <Link href="/dashboard">
          <Button variant="primary" fullWidth>
            Kembali ke Dashboard
          </Button>
        </Link>
      }
    />
  )
}
