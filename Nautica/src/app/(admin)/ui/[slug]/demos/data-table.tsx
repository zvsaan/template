"use client"

import { useState } from "react"
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Avatar, Badge, Button, ComponentCard, DataTable, Dropdown, IconButton, Progress } from "@/components/ui"
import { members } from "@/data/people"

const people = members.slice(0, 12)

export default function Tables() {
  const [loading, setLoading] = useState(false)
  return (
    <>
      <ComponentCard
        props={[
          {
            name: "columns",
            type: "DataColumn<T>[]",
            required: true,
            description: "key, header, render, value, sortable, align, width, hideable, hidden",
          },
          { name: "rows / rowKey", type: "T[] / (row) => key", required: true },
          { name: "searchable", type: "boolean", description: "Kotak cari global" },
          { name: "columnToggle / densityToggle / exportCsv", type: "boolean | string", description: "Tombol toolbar" },
          {
            name: "selectable / selected / onSelectedChange",
            type: "boolean / key[] / fn",
            description: "Checkbox baris",
          },
          { name: "rowNumbers / striped / stickyHeader", type: "boolean" },
          { name: "expandable", type: "(row) => ReactNode", description: "Baris detail" },
          { name: "actions", type: "(row) => ReactNode", description: "Kolom aksi" },
          {
            name: "pageSize / pageSizeOptions",
            type: "number / number[]",
            default: "10 / [5,10,20,50]",
            description: "0 = tanpa pagination",
          },
          { name: "loading / empty", type: "boolean / ReactNode" },
          { name: "mobileCards", type: "boolean", default: "true", description: "Mode kartu < md" },
          {
            name: "server",
            type: "{ total, page, onPageChange, onSearch?, onSort? }",
            description: "Mode server-side",
          },
        ]}
        title="DataTable lengkap"
        description="Cari · sort (asc/desc/off) · sembunyikan kolom · kepadatan · ekspor CSV · pilih baris · nomor · expandable · aksi · pagination + page size."
        code={`<DataTable rows={rows} rowKey={(r) => r.id} searchable columnToggle densityToggle exportCsv selectable rowNumbers striped stickyHeader\n  expandable={(r) => <p>Detail {r.nama}</p>} actions={(r) => <IconButton …/>}\n  columns={[{ key: "nama", header: "Nama", sortable: true, render: (r) => … }]} />`}
      >
        <div className="-m-6">
          <DataTable
            rows={people}
            rowKey={(r) => r.id}
            searchable
            columnToggle
            densityToggle
            exportCsv="anggota.csv"
            selectable
            rowNumbers
            striped
            pageSize={5}
            loading={loading}
            toolbarRight={
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setLoading(true)
                  setTimeout(() => setLoading(false), 1200)
                }}
              >
                Simulasi loading
              </Button>
            }
            expandable={(r) => (
              <div className="grid gap-2 text-sm sm:grid-cols-3">
                <p>
                  <span className="text-fg-3">Email:</span> {r.email}
                </p>
                <p>
                  <span className="text-fg-3">Peran:</span> {r.peran}
                </p>
                <p>
                  <span className="text-fg-3">Skor:</span> {r.skor}
                </p>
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
                  { label: "Lihat" },
                  { label: "Edit", icon: <Pencil /> },
                  { divider: true, label: "" },
                  { label: `Hapus ${r.nama.split(" ")[0]}`, icon: <Trash2 />, danger: true },
                ]}
              />
            )}
            columns={[
              {
                key: "nama",
                header: "Nama",
                sortable: true,
                render: (r) => (
                  <span className="flex items-center gap-2.5">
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
                  <Badge tone={r.status === "Aktif" ? "success" : r.status === "Diundang" ? "warning" : "neutral"} dot>
                    {r.status}
                  </Badge>
                ),
              },
              {
                key: "skor",
                header: "Skor",
                sortable: true,
                align: "right",
                render: (r) => <Progress value={r.skor} size="sm" className="ml-auto w-24" />,
              },
            ]}
          />
        </div>
      </ComponentCard>
      <ComponentCard
        title="Tabel sederhana"
        description="Tanpa toolbar/pagination — `pageSize={0}`."
        code={`<DataTable rows={rows} rowKey={(r) => r.id} pageSize={0} columns={cols} className="shadow-none" />`}
      >
        <DataTable
          rows={people.slice(0, 4)}
          rowKey={(r) => r.id}
          pageSize={0}
          className="shadow-none ring-1 ring-line"
          columns={[
            { key: "nama", header: "Nama" },
            { key: "peran", header: "Peran" },
            { key: "skor", header: "Skor", align: "right" },
          ]}
        />
      </ComponentCard>
    </>
  )
}
