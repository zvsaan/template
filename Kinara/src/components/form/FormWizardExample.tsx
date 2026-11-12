"use client";

import { useState } from "react";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import RadioGroup from "@/components/ui/input/RadioGroup";
import TextInput from "@/components/ui/input/TextInput";
import Textarea from "@/components/ui/input/Textarea";
import Select from "@/components/ui/select/Select";
import Stepper from "@/components/ui/stepper/Stepper";
import { useToast } from "@/components/ui/toast/ToastContext";

const steps = [
  { label: "Akun", description: "Info login" },
  { label: "Profil", description: "Data diri" },
  { label: "Paket", description: "Pilih langganan" },
  { label: "Selesai", description: "Konfirmasi" },
];

/** Contoh form multi-langkah — pola untuk form dengan banyak isian. */
export default function FormWizardExample() {
  const [step, setStep] = useState(0);
  const toast = useToast();
  const terakhir = step === steps.length - 1;

  return (
    <ComponentCard title="Pendaftaran" desc="Form panjang dipecah menjadi beberapa langkah">
      <Stepper currentStep={step} steps={steps} />

      <div className="min-h-64 rounded-xl border border-(--border-default) p-5">
        {step === 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextInput label="Email" type="email" placeholder="email@contoh.id" required />
            <TextInput label="Username" placeholder="username" required />
            <TextInput label="Password" type="password" placeholder="••••••••" required />
            <TextInput label="Ulangi Password" type="password" placeholder="••••••••" required />
          </div>
        )}
        {step === 1 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextInput label="Nama Lengkap" placeholder="Nama lengkap" />
            <Select label="Kota" options={[{ value: "jkt", label: "Jakarta" }, { value: "bdg", label: "Bandung" }, { value: "sby", label: "Surabaya" }]} placeholder="Pilih kota..." />
            <div className="md:col-span-2">
              <Textarea label="Alamat" placeholder="Alamat lengkap" rows={3} />
            </div>
          </div>
        )}
        {step === 2 && (
          <RadioGroup
            defaultValue="pro"
            options={[
              { value: "basic", label: "Basic", description: "Rp 0 / bulan — fitur dasar" },
              { value: "pro", label: "Pro", description: "Rp 99.000 / bulan — semua fitur" },
              { value: "enterprise", label: "Enterprise", description: "Hubungi kami — dukungan khusus" },
            ]}
          />
        )}
        {step === 3 && (
          <div className="py-8 text-center">
            <h3 className="text-lg font-semibold text-(--text-heading)">Semua data sudah lengkap</h3>
            <p className="mt-2 text-sm text-(--text-caption)">Periksa kembali, lalu klik Kirim untuk menyelesaikan pendaftaran.</p>
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          Kembali
        </Button>
        <Button
          onClick={() => {
            if (terakhir) {
              toast.success("Pendaftaran berhasil dikirim", "Selesai");
              setStep(0);
            } else {
              setStep((s) => s + 1);
            }
          }}
        >
          {terakhir ? "Kirim" : "Lanjut"}
        </Button>
      </div>
    </ComponentCard>
  );
}
