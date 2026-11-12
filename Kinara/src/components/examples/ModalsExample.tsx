"use client";

import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import PhoneInput, { type Country } from "@/components/ui/input/PhoneInput";
import TextInput from "@/components/ui/input/TextInput";
import { Modal, ModalDialog } from "@/components/ui/modal";
import Select from "@/components/ui/select/Select";
import { useToast } from "@/components/ui/toast/ToastContext";
import { useModal } from "@/hooks/useModal";
import countriesData from "@/data/countries.json";

const countries = countriesData as Country[];

export default function ModalsExample() {
  const sederhana = useModal();
  const form = useModal();
  const konfirmasi = useModal();
  const scroll = useModal();
  const toast = useToast();

  return (
    <>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ComponentCard title="Modal Sederhana" desc="Konten bebas tanpa header/footer bawaan">
          <Button size="sm" onClick={sederhana.openModal}>Buka Modal</Button>
        </ComponentCard>
        <ComponentCard title="Form Modal" desc="ModalDialog dengan judul, deskripsi, dan footer">
          <Button size="sm" onClick={form.openModal}>Buka Form</Button>
        </ComponentCard>
        <ComponentCard title="Konfirmasi" desc="Untuk aksi permanen seperti hapus data">
          <Button variant="outline" size="sm" onClick={konfirmasi.openModal}>Hapus Data</Button>
        </ComponentCard>
        <ComponentCard title="Konten Besar" desc="Modal bisa di-scroll vertikal & horizontal">
          <Button variant="outline" size="sm" onClick={scroll.openModal}>Buka Modal Scroll</Button>
        </ComponentCard>
      </div>

      <Modal isOpen={sederhana.isOpen} onClose={sederhana.closeModal} className="max-w-md">
        <div className="p-6">
          <h3 className="mb-2 text-lg font-semibold text-(--text-heading)">Halo!</h3>
          <p className="mb-5 text-sm text-(--text-caption)">Ini contoh modal sederhana. Tekan Esc atau klik di luar untuk menutup.</p>
          <div className="flex justify-end">
            <Button size="sm" onClick={sederhana.closeModal}>Tutup</Button>
          </div>
        </div>
      </Modal>

      <ModalDialog
        isOpen={form.isOpen}
        onClose={form.closeModal}
        title="Tambah Pengguna"
        description="Isi data pengguna baru"
        size="lg"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={form.closeModal}>Batal</Button>
            <Button size="sm" onClick={() => { form.closeModal(); toast.success("Pengguna ditambahkan"); }}>Simpan</Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextInput label="Nama" placeholder="Nama lengkap" />
          <TextInput label="Email" type="email" validate placeholder="email@contoh.id" />
          <PhoneInput label="No. HP" countries={countries} defaultCountry="id" />
          <Select label="Peran" options={[{ value: "admin", label: "Admin" }, { value: "editor", label: "Editor" }, { value: "viewer", label: "Viewer" }]} placeholder="Pilih peran..." />
        </div>
      </ModalDialog>

      <ModalDialog
        isOpen={konfirmasi.isOpen}
        onClose={konfirmasi.closeModal}
        title="Hapus data ini?"
        description="Tindakan ini tidak bisa dibatalkan."
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={konfirmasi.closeModal}>Batal</Button>
            <Button size="sm" onClick={() => { konfirmasi.closeModal(); toast.success("Data dihapus"); }}>Ya, hapus</Button>
          </div>
        }
      >
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          Data yang sudah dihapus tidak bisa dikembalikan.
        </div>
      </ModalDialog>

      <ModalDialog isOpen={scroll.isOpen} onClose={scroll.closeModal} title="Konten Besar" description="Konten melebihi ukuran modal" size="md">
        <div style={{ width: "900px" }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <p key={i} className="whitespace-nowrap border-b border-(--border-light) py-3 text-sm text-(--text-body)">
              Baris {i + 1} — konten panjang yang memaksa scroll horizontal agar terlihat berfungsi dengan baik.
            </p>
          ))}
        </div>
      </ModalDialog>
    </>
  );
}
