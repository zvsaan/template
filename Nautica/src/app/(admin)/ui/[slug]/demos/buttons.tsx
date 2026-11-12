"use client"

import { Bell, Download, Heart, Mail, Plus, Settings, Trash2 } from "lucide-react"
import { Button, ComponentCard, DemoRow, IconButton, type ButtonVariant } from "@/components/ui"

const buttonVariants: ButtonVariant[] = ["primary", "accent", "soft", "outline", "ghost", "danger", "success", "dark"]

export default function Buttons() {
  return (
    <>
      <ComponentCard
        title="Varian"
        description="Prop `variant`."
        code={`<Button variant="primary">Simpan</Button>`}
        props={[
          {
            name: "variant",
            type: '"primary" | "accent" | "soft" | "outline" | "ghost" | "danger" | "success" | "dark"',
            default: '"primary"',
            description: "Gaya visual",
          },
          { name: "size", type: '"xs" | "sm" | "md" | "lg" | "xl"', default: '"md"' },
          { name: "shape", type: '"pill" | "rounded" | "square"', default: '"pill"' },
          { name: "isLoading", type: "boolean", description: "Tampilkan spinner & nonaktifkan" },
          { name: "leftIcon / rightIcon", type: "ReactNode" },
          { name: "fullWidth", type: "boolean" },
        ]}
      >
        <DemoRow>
          {buttonVariants.map((v) => (
            <Button key={v} variant={v}>
              {v}
            </Button>
          ))}
        </DemoRow>
      </ComponentCard>
      <ComponentCard title="Ukuran" description="Prop `size` xs–xl." code={`<Button size="lg">Large</Button>`}>
        <DemoRow>
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="xl">Extra large</Button>
        </DemoRow>
      </ComponentCard>
      <ComponentCard title="Bentuk" description="Prop `shape`." code={`<Button shape="square">Square</Button>`}>
        <DemoRow>
          <Button shape="pill">Pill</Button>
          <Button shape="rounded" variant="soft">
            Rounded
          </Button>
          <Button shape="square" variant="outline">
            Square
          </Button>
        </DemoRow>
      </ComponentCard>
      <ComponentCard
        title="Ikon, loading, disabled, full width"
        code={`<Button leftIcon={<Plus />} isLoading>Tambah</Button>`}
      >
        <DemoRow>
          <Button leftIcon={<Plus className="size-4" />}>Tambah</Button>
          <Button variant="outline" rightIcon={<Download className="size-4" />}>
            Unduh
          </Button>
          <Button isLoading>Memuat</Button>
          <Button disabled>Nonaktif</Button>
        </DemoRow>
        <Button fullWidth variant="soft">
          Lebar penuh
        </Button>
      </ComponentCard>
      <ComponentCard
        title="IconButton"
        code={`<IconButton aria-label="Notifikasi" variant="surface" dot><Bell /></IconButton>`}
      >
        <DemoRow>
          <IconButton aria-label="a" variant="primary">
            <Heart />
          </IconButton>
          <IconButton aria-label="b" variant="soft">
            <Mail />
          </IconButton>
          <IconButton aria-label="c" variant="outline">
            <Settings />
          </IconButton>
          <IconButton aria-label="d" variant="surface" dot>
            <Bell />
          </IconButton>
          <IconButton aria-label="e" variant="ghost">
            <Trash2 />
          </IconButton>
          <IconButton aria-label="f" size="sm" variant="outline">
            <Plus />
          </IconButton>
          <IconButton aria-label="g" size="lg" variant="primary">
            <Plus />
          </IconButton>
        </DemoRow>
      </ComponentCard>
    </>
  )
}
