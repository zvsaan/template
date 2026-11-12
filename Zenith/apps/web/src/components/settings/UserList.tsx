"use client"

import { useState } from "react"
import { KeyRound, Pencil, Trash2, UserCog, UserPlus } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { Panel } from "@/components/common/Panel"
import { Avatar, Badge, Button, FilterableTable, Input, KeyboardForm, Modal, RowActions, Select, useToast, type FilterableColumn } from "@/components/ui"
import { pintasanDaftar, usePintasanTambah } from "@/components/ui/Daftar"
import { VARIAN_PENGGUNA } from "@/lib/status"
import type { RoleRow, UserRow } from "@/services/users"

export function UserList({ users, roles }: { users: UserRow[]; roles: RoleRow[] }) {
  const toast = useToast()
  const [buka, setBuka] = useState(false)
  const [email, setEmail] = useState("")
  const [roleId, setRoleId] = useState(roles[1]?.id ?? "")
  usePintasanTambah(() => setBuka(true), !buka)

  const undang = () => {
    if (!email.trim()) return toast.error("Email wajib diisi.")
    toast.success(`Undangan dikirim ke ${email}`)
    setEmail("")
    setBuka(false)
  }

  const columns: FilterableColumn<UserRow>[] = [
    {
      key: "nama",
      header: "Pengguna",
      cell: (u) => (
        <div className="flex items-center gap-3">
          <Avatar name={u.nama} size="sm" status={u.status === "Aktif" ? "online" : "offline"} />
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900 dark:text-fg">{u.nama}</p>
            <p className="truncate text-[11px] text-slate-400">{u.email}</p>
          </div>
        </div>
      ),
      filterValue: (u) => `${u.nama} ${u.email}`,
      sortValue: (u) => u.nama,
    },
    { key: "peran", header: "Peran", cell: (u) => <Badge variant="outline" size="sm">{u.role.nama}</Badge>, filterValue: (u) => u.role.nama, sortValue: (u) => u.role.nama },
    { key: "status", header: "Status", cell: (u) => <Badge variant={VARIAN_PENGGUNA[u.status]} size="sm" dot>{u.status}</Badge>, filterValue: (u) => u.status, sortValue: (u) => u.status },
    { key: "aktif", header: "Terakhir Aktif", cell: (u) => <span className="text-xs text-slate-500">{u.terakhirAktif}</span>, sortValue: (u) => u.terakhirAktif },
    {
      key: "aksi",
      header: "Aksi",
      sortable: false,
      cell: (u) => (
        <RowActions
          items={[
            { label: "Ubah peran", icon: Pencil, onClick: () => toast.info(`Ubah peran ${u.nama} (demo)`) },
            { label: "Reset password", icon: KeyRound, onClick: () => toast.success(`Tautan reset dikirim ke ${u.email}`) },
            { label: "Nonaktifkan", icon: Trash2, danger: true, onClick: () => toast.success(`${u.nama} dinonaktifkan (demo)`) },
          ]}
        />
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <ListHeader
        icon={UserCog}
        title="Pengguna"
        description="Kelola anggota tim dan perannya."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Pengaturan" }, { label: "Pengguna" }]}
        action={<Button size="sm" pintasan="Ctrl+N" leftIcon={<UserPlus className="h-3.5 w-3.5" />} onClick={() => setBuka(true)}>Undang</Button>}
      />
      <Panel>
        <FilterableTable
          columns={columns}
          rows={users}
          rowKey={(u) => u.id}
          selectable
          bulkActions={(keys) => (
            <Button size="sm" variant="danger" onClick={() => toast.success(`${keys.size} pengguna dinonaktifkan (demo)`)}>
              Nonaktifkan
            </Button>
          )}
          searchPlaceholder="Cari nama atau email..."
          pintasan={pintasanDaftar({ tambah: "Undang pengguna" }).filter((p) => p.tombol[0] !== "/")}
        />
      </Panel>

      <Modal
        isOpen={buka}
        onClose={() => setBuka(false)}
        title="Undang Pengguna"
        size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setBuka(false)}>Batal</Button>
            <Button onClick={undang}>Kirim Undangan</Button>
          </>
        }
      >
        <KeyboardForm onSubmit={undang} className="space-y-4">
          <Input label="Email" type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
          <Select label="Peran" options={roles.map((r) => ({ value: r.id, label: r.nama }))} value={roleId} onChange={setRoleId} />
        </KeyboardForm>
      </Modal>
    </div>
  )
}
