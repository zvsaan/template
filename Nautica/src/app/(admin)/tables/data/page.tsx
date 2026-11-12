"use client"

import { useState } from "react"
import { MoreHorizontal, Pencil, Plus, Trash2, UserPlus } from "lucide-react"

import { AppShell } from "@/components/layout"
import {
  Avatar,
  Badge,
  Button,
  ConfirmDialog,
  DataTable,
  Dropdown,
  IconButton,
  Input,
  Modal,
  Progress,
  Select,
  useToast,
} from "@/components/ui"
import { members, ROLES, toEmail, type Member } from "@/data/people"

type Row = Member
const tone = { Aktif: "success", Nonaktif: "neutral", Diundang: "warning" } as const

export default function DataTablePage() {
  const t = useToast()
  const [rows, setRows] = useState<Row[]>(members)
  const [sel, setSel] = useState<(string | number)[]>([])
  const [del, setDel] = useState<Row | null>(null)
  const [add, setAdd] = useState(false)
  const [form, setForm] = useState({ nama: "", email: "", peran: "Viewer" })

  return (
    <AppShell
      title="Data Table"
      crumbs={[{ label: "Tabel" }, { label: "Data Table" }]}
      actions={
        <Button leftIcon={<UserPlus className="size-4" />} onClick={() => setAdd(true)}>
          Tambah Anggota
        </Button>
      }
    >
      <DataTable
        rows={rows}
        rowKey={(r) => r.id}
        searchable
        searchPlaceholder="Cari nama / email…"
        columnToggle
        densityToggle
        exportCsv="anggota.csv"
        selectable
        selected={sel}
        onSelectedChange={setSel}
        rowNumbers
        striped
        stickyHeader
        pageSize={8}
        toolbarRight={
          sel.length > 0 ? (
            <Button
              size="sm"
              variant="danger"
              leftIcon={<Trash2 className="size-4" />}
              onClick={() => {
                setRows((r) => r.filter((x) => !sel.includes(x.id)))
                t.success(`${sel.length} anggota dihapus`)
                setSel([])
              }}
            >
              Hapus terpilih
            </Button>
          ) : undefined
        }
        expandable={(r) => (
          <div className="grid gap-3 text-sm sm:grid-cols-4">
            <p>
              <span className="block text-xs text-fg-3">Email</span>
              {r.email}
            </p>
            <p>
              <span className="block text-xs text-fg-3">Peran</span>
              {r.peran}
            </p>
            <p>
              <span className="block text-xs text-fg-3">Bergabung</span>
              {r.bergabung}
            </p>
            <div>
              <span className="block text-xs text-fg-3">Onboarding</span>
              <Progress value={r.progres} size="sm" showValue className="mt-1" />
            </div>
          </div>
        )}
        actions={(r) => (
          <Dropdown
            trigger={
              <IconButton aria-label="Aksi" variant="ghost" size="sm">
                <MoreHorizontal />
              </IconButton>
            }
            items={[
              { label: "Edit", icon: <Pencil />, onSelect: () => t.info("Edit", r.nama) },
              { divider: true, label: "" },
              { label: "Hapus", icon: <Trash2 />, danger: true, onSelect: () => setDel(r) },
            ]}
          />
        )}
        columns={[
          {
            key: "nama",
            header: "Nama",
            sortable: true,
            render: (r) => (
              <span className="flex items-center gap-3">
                <Avatar name={r.nama} size="sm" />
                <span>
                  <b className="block">{r.nama}</b>
                  <span className="text-xs text-fg-3">{r.email}</span>
                </span>
              </span>
            ),
          },
          { key: "peran", header: "Peran", sortable: true },
          {
            key: "status",
            header: "Status",
            sortable: true,
            render: (r) => (
              <Badge tone={tone[r.status]} dot>
                {r.status}
              </Badge>
            ),
          },
          {
            key: "progres",
            header: "Onboarding",
            sortable: true,
            align: "right",
            render: (r) => <Progress value={r.progres} size="sm" className="ml-auto w-28" />,
            hidden: true,
          },
          { key: "bergabung", header: "Bergabung", align: "right", className: "text-fg-2" },
        ]}
      />

      <ConfirmDialog
        open={!!del}
        onClose={() => setDel(null)}
        title={`Hapus ${del?.nama}?`}
        description="Data anggota akan dihapus permanen."
        confirmText="Ya, hapus"
        onConfirm={() => {
          setRows((r) => r.filter((x) => x.id !== del!.id))
          t.success("Anggota dihapus")
          setDel(null)
        }}
      />
      <Modal
        open={add}
        onClose={() => setAdd(false)}
        title="Tambah anggota"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAdd(false)}>
              Batal
            </Button>
            <Button
              leftIcon={<Plus className="size-4" />}
              onClick={() => {
                if (!form.nama) return
                setRows((r) => [
                  {
                    id: Date.now(),
                    nama: form.nama,
                    email: form.email || toEmail(form.nama),
                    peran: form.peran,
                    status: "Diundang",
                    progres: 0,
                    skor: 0,
                    bergabung: "Hari ini",
                  },
                  ...r,
                ])
                setAdd(false)
                setForm({ nama: "", email: "", peran: "Viewer" })
                t.success("Anggota ditambahkan", "Undangan terkirim.")
              }}
            >
              Simpan
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input label="Nama" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} required />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <Select
            label="Peran"
            value={form.peran}
            onChange={(e) => setForm({ ...form, peran: e.target.value })}
            options={ROLES.map((r) => ({ value: r, label: r }))}
          />
        </div>
      </Modal>
    </AppShell>
  )
}
