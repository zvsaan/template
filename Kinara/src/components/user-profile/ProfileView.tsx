"use client";

import Button from "@/components/ui/button/Button";
import TextInput from "@/components/ui/input/TextInput";
import Textarea from "@/components/ui/input/Textarea";
import { ModalDialog } from "@/components/ui/modal";
import Switch from "@/components/ui/switch/Switch";
import { useToast } from "@/components/ui/toast/ToastContext";
import { siteConfig } from "@/config/site";
import { useModal } from "@/hooks/useModal";
import InfoCard from "./InfoCard";
import UserMetaCard from "./UserMetaCard";

export default function ProfileView() {
  const { user } = siteConfig;
  const toast = useToast();
  const editModal = useModal();

  const [namaDepan, ...sisa] = user.name.split(" ");

  const infoPribadi = [
    { label: "Nama Depan", value: namaDepan },
    { label: "Nama Belakang", value: sisa.join(" ") || "-" },
    { label: "Email", value: user.email },
    { label: "Telepon", value: "+62 812 3456 7890" },
    { label: "Bio", value: user.role },
  ];

  const alamat = [
    { label: "Negara", value: "Indonesia" },
    { label: "Kota / Provinsi", value: "Jakarta Selatan, DKI Jakarta" },
    { label: "Kode Pos", value: "12950" },
    { label: "NPWP", value: "12.345.678.9-012.000" },
  ];

  const simpan = () => {
    editModal.closeModal();
    toast.success("Profil berhasil diperbarui");
  };

  return (
    <div className="space-y-6">
      <UserMetaCard onEdit={editModal.openModal} />
      <InfoCard title="Informasi Pribadi" fields={infoPribadi} onEdit={editModal.openModal} />
      <InfoCard title="Alamat" fields={alamat} onEdit={editModal.openModal} />

      <div className="rounded-2xl border border-(--border-default) p-5 lg:p-6">
        <h4 className="mb-1 text-lg font-semibold text-(--text-heading)">Keamanan</h4>
        <p className="mb-5 text-sm text-(--text-caption)">Atur password dan verifikasi dua langkah.</p>
        <div className="space-y-4">
          <Switch label="Verifikasi dua langkah (2FA)" defaultChecked />
          <Switch label="Notifikasi login dari perangkat baru" defaultChecked />
          <Button variant="outline" size="sm" onClick={() => toast.info("Tautan ganti password dikirim ke email")}>
            Ganti Password
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-red-200 p-5 dark:border-red-500/30 lg:p-6">
        <h4 className="mb-1 text-lg font-semibold text-red-600 dark:text-red-400">Zona Berbahaya</h4>
        <p className="mb-5 text-sm text-(--text-caption)">Menghapus akun bersifat permanen dan tidak bisa dibatalkan.</p>
        <Button variant="outline" size="sm" className="text-red-600! ring-red-300!" onClick={() => toast.error("Ini hanya contoh — akun tidak dihapus")}>
          Hapus Akun
        </Button>
      </div>

      <ModalDialog
        isOpen={editModal.isOpen}
        onClose={editModal.closeModal}
        title="Edit Profil"
        description="Perbarui data diri agar profilmu tetap terkini."
        size="lg"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={editModal.closeModal}>Batal</Button>
            <Button size="sm" onClick={simpan}>Simpan</Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextInput label="Nama Depan" defaultValue={namaDepan} />
          <TextInput label="Nama Belakang" defaultValue={sisa.join(" ")} />
          <TextInput label="Email" type="email" defaultValue={user.email} />
          <TextInput label="Telepon" defaultValue="+62 812 3456 7890" />
          <div className="md:col-span-2">
            <Textarea label="Bio" defaultValue={user.role} rows={3} />
          </div>
        </div>
      </ModalDialog>
    </div>
  );
}
