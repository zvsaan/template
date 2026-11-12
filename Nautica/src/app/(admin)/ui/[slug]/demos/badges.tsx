"use client"

import { useState } from "react"
import { Bell, Mail, Star, Zap } from "lucide-react"
import { Badge, Button, ComponentCard, CountBadge, DemoRow, IconButton, type BadgeTone } from "@/components/ui"

const tones: BadgeTone[] = ["primary", "accent", "success", "warning", "danger", "info", "violet", "pink", "neutral"]

export default function Badges() {
  const [tags, setTags] = useState(["React", "Next.js", "Tailwind"])
  return (
    <>
      <ComponentCard
        title="Soft (default)"
        description="9 tone."
        code={`<Badge tone="success">Aktif</Badge>`}
        props={[
          {
            name: "tone",
            type: '"primary" | "accent" | "success" | "warning" | "danger" | "info" | "violet" | "pink" | "neutral"',
            default: '"primary"',
          },
          { name: "variant", type: '"soft" | "solid" | "outline" | "gradient"', default: '"soft"' },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"' },
          { name: "dot / pulse", type: "boolean", description: "Titik status / berdenyut" },
          { name: "icon / iconRight", type: "ReactNode" },
          { name: "onRemove", type: "() => void", description: "Tampilkan tombol hapus" },
          { name: "square", type: "boolean" },
        ]}
      >
        <DemoRow>
          {tones.map((t) => (
            <Badge key={t} tone={t}>
              {t}
            </Badge>
          ))}
        </DemoRow>
      </ComponentCard>
      <ComponentCard title="Solid · Outline · Gradient" code={`<Badge tone="primary" variant="gradient">Pro</Badge>`}>
        <DemoRow label="Solid">
          {tones.map((t) => (
            <Badge key={t} tone={t} variant="solid">
              {t}
            </Badge>
          ))}
        </DemoRow>
        <DemoRow label="Outline">
          {tones.map((t) => (
            <Badge key={t} tone={t} variant="outline">
              {t}
            </Badge>
          ))}
        </DemoRow>
        <DemoRow label="Gradient">
          {tones.slice(0, 6).map((t) => (
            <Badge key={t} tone={t} variant="gradient">
              {t}
            </Badge>
          ))}
        </DemoRow>
      </ComponentCard>
      <ComponentCard
        title="Dot · Pulse · Ikon · Ukuran · Kotak"
        code={`<Badge tone="danger" pulse>Live</Badge>\n<Badge icon={<Star />} iconRight={<Zap />}>Favorit</Badge>`}
      >
        <DemoRow>
          <Badge tone="success" dot>
            Online
          </Badge>
          <Badge tone="danger" pulse variant="solid">
            Live
          </Badge>
          <Badge icon={<Star />}>Favorit</Badge>
          <Badge tone="accent" iconRight={<Zap />}>
            Cepat
          </Badge>
          <Badge size="sm">Kecil</Badge>
          <Badge size="lg" tone="violet">
            Besar
          </Badge>
          <Badge square tone="neutral">
            Kotak
          </Badge>
        </DemoRow>
      </ComponentCard>
      <ComponentCard
        title="Bisa dihapus & CountBadge"
        code={`<Badge onRemove={() => remove(tag)}>{tag}</Badge>\n<CountBadge count={120} />`}
      >
        <DemoRow>
          {tags.map((t) => (
            <Badge key={t} tone="primary" onRemove={() => setTags((s) => s.filter((x) => x !== t))}>
              {t}
            </Badge>
          ))}
          {tags.length < 3 && (
            <Button size="xs" variant="ghost" onClick={() => setTags(["React", "Next.js", "Tailwind"])}>
              Reset
            </Button>
          )}
        </DemoRow>
        <DemoRow label="CountBadge">
          <span className="relative inline-flex">
            <IconButton aria-label="n" variant="surface">
              <Bell />
            </IconButton>
            <CountBadge count={3} className="absolute -right-1 -top-1" />
          </span>
          <span className="relative inline-flex">
            <IconButton aria-label="m" variant="surface">
              <Mail />
            </IconButton>
            <CountBadge count={120} tone="primary" className="absolute -right-2 -top-1" />
          </span>
        </DemoRow>
      </ComponentCard>
    </>
  )
}
