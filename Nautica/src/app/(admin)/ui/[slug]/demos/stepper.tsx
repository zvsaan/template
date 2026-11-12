"use client"

import { useState } from "react"
import { Users } from "lucide-react"
import { Button, ComponentCard, DemoRow, Stepper } from "@/components/ui"

export default function Steppers() {
  const [s, setS] = useState(1)
  const steps = [
    { label: "Akun", description: "Data dasar", icon: <Users /> },
    { label: "Alamat", description: "Pengiriman" },
    { label: "Pembayaran", description: "Metode" },
    { label: "Selesai" },
  ]
  return (
    <>
      <ComponentCard
        title="Horizontal — bisa diklik & ikon kustom"
        code={`<Stepper steps={steps} current={s} onStepClick={setS} />`}
      >
        <Stepper steps={steps} current={s} onStepClick={(i) => i <= s && setS(i)} />
        <DemoRow className="mt-6">
          <Button variant="outline" onClick={() => setS((x) => Math.max(0, x - 1))}>
            Kembali
          </Button>
          <Button onClick={() => setS((x) => Math.min(steps.length - 1, x + 1))}>Lanjut</Button>
        </DemoRow>
      </ComponentCard>
      <ComponentCard title="Vertikal" code={`<Stepper orientation="vertical" … />`}>
        <Stepper steps={steps} current={2} orientation="vertical" />
      </ComponentCard>
    </>
  )
}
