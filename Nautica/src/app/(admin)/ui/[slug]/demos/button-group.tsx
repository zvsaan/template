"use client"

import { Download, Plus } from "lucide-react"
import { Button, ButtonGroup, ComponentCard, DemoRow } from "@/components/ui"

export default function ButtonGroups() {
  return (
    <>
      <ComponentCard title="Horizontal" code={`<ButtonGroup><Button>Kiri</Button><Button>Kanan</Button></ButtonGroup>`}>
        <DemoRow>
          <ButtonGroup>
            <Button>Kiri</Button>
            <Button>Tengah</Button>
            <Button>Kanan</Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline">Hari</Button>
            <Button variant="outline">Minggu</Button>
            <Button variant="outline">Bulan</Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="soft" leftIcon={<Plus className="size-4" />}>
              Tambah
            </Button>
            <Button variant="soft" leftIcon={<Download className="size-4" />}>
              Unduh
            </Button>
          </ButtonGroup>
        </DemoRow>
      </ComponentCard>
      <ComponentCard title="Vertikal" code={`<ButtonGroup vertical>…</ButtonGroup>`}>
        <ButtonGroup vertical>
          <Button variant="outline">Satu</Button>
          <Button variant="outline">Dua</Button>
          <Button variant="outline">Tiga</Button>
        </ButtonGroup>
      </ComponentCard>
    </>
  )
}
