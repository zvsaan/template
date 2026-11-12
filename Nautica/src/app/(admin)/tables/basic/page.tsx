"use client"

import { MoreHorizontal } from "lucide-react"

import { AppShell } from "@/components/layout"
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  Dropdown,
  IconButton,
  Progress,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
} from "@/components/ui"
import { projectInvoices, projectMembers } from "@/data/projects"

const tone = { Aktif: "success", Pending: "warning", Batal: "danger" } as const

export default function BasicTablePage() {
  return (
    <AppShell title="Tabel Dasar" crumbs={[{ label: "Tabel" }, { label: "Tabel Dasar" }]}>
      <div className="flex flex-col gap-6">
        <Card padding="none">
          <div className="flex items-center justify-between p-6 pb-4">
            <h3 className="text-lg font-semibold">Anggota Tim</h3>
            <Button variant="outline" size="sm">
              Lihat semua
            </Button>
          </div>
          <Table className="rounded-none border-0">
            <THead>
              <tr>
                <TH>Pengguna</TH>
                <TH>Proyek</TH>
                <TH>Tim</TH>
                <TH>Status</TH>
                <TH className="text-right">Budget</TH>
                <TH />
              </tr>
            </THead>
            <TBody>
              {projectMembers.map((u) => (
                <TR key={u.name}>
                  <TD>
                    <span className="flex items-center gap-3">
                      <Avatar name={u.name} size="md" />
                      <span>
                        <b className="block">{u.name}</b>
                        <span className="text-xs text-fg-3">{u.role}</span>
                      </span>
                    </span>
                  </TD>
                  <TD>{u.project}</TD>
                  <TD>
                    <AvatarGroup people={u.team.map((t) => ({ name: t }))} max={3} size="xs" />
                  </TD>
                  <TD>
                    <Badge tone={tone[u.status as keyof typeof tone]}>{u.status}</Badge>
                  </TD>
                  <TD className="text-right font-medium">{u.budget}</TD>
                  <TD className="text-right">
                    <Dropdown
                      trigger={
                        <IconButton aria-label="Opsi" variant="ghost" size="sm">
                          <MoreHorizontal />
                        </IconButton>
                      }
                      items={[{ label: "Lihat" }, { label: "Edit" }, { label: "Hapus", danger: true }]}
                    />
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
        <Card padding="none">
          <div className="p-6 pb-4">
            <h3 className="text-lg font-semibold">Tagihan</h3>
          </div>
          <Table className="rounded-none border-0">
            <THead>
              <tr>
                <TH>No</TH>
                <TH>Pelanggan</TH>
                <TH>Tanggal</TH>
                <TH>Jumlah</TH>
                <TH>Progres</TH>
                <TH>Status</TH>
              </tr>
            </THead>
            <TBody>
              {projectInvoices.map((i) => (
                <TR key={i.no}>
                  <TD className="font-medium text-primary-600">{i.no}</TD>
                  <TD>{i.customer}</TD>
                  <TD className="text-fg-2">{i.date}</TD>
                  <TD className="font-medium">{i.amount}</TD>
                  <TD>
                    <Progress value={i.progress} size="sm" className="w-28" />
                  </TD>
                  <TD>
                    <Badge
                      tone={i.status === "Lunas" ? "success" : i.status === "Sebagian" ? "warning" : "neutral"}
                      variant="outline"
                    >
                      {i.status}
                    </Badge>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
      </div>
    </AppShell>
  )
}
