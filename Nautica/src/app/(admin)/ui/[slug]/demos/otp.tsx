"use client"

import { useState } from "react"
import { ComponentCard, OtpInput, useToast } from "@/components/ui"

export default function Otps() {
  const [v, setV] = useState("")
  const [m, setM] = useState("")
  const t = useToast()
  return (
    <>
      <ComponentCard
        title="OTP 6 digit"
        description="Auto-maju, Backspace mundur, paste sekaligus, panah kiri/kanan."
        code={`<OtpInput value={v} onChange={setV} length={6} onComplete={(code) => verify(code)} />`}
      >
        <OtpInput
          label="Kode verifikasi"
          info="Dikirim ke nomor kamu"
          value={v}
          onChange={setV}
          onComplete={(c) => t.success("Kode lengkap", c)}
          hint="Coba paste: 123456"
        />
      </ComponentCard>
      <ComponentCard title="4 digit, masked, besar" code={`<OtpInput length={4} masked size="lg" />`}>
        <OtpInput label="PIN" value={m} onChange={setM} length={4} masked size="lg" />
      </ComponentCard>
    </>
  )
}
