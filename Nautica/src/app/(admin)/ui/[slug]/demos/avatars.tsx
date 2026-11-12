"use client"

import { Avatar, AvatarGroup, ComponentCard, DemoRow } from "@/components/ui"

export default function Avatars() {
  return (
    <>
      <ComponentCard title="Ukuran" code={`<Avatar name="Ayu Lestari" size="md" />`}>
        <DemoRow>
          <Avatar name="Ayu Lestari" size="xs" />
          <Avatar name="Bima Sakti" size="sm" />
          <Avatar name="Citra Dewi" size="md" />
          <Avatar name="Dewi Anggraini" size="lg" />
          <Avatar name="Eko Prasetyo" size="xl" />
        </DemoRow>
      </ComponentCard>
      <ComponentCard title="Status & bentuk" code={`<Avatar name="Ayu" status="online" shape="rounded" />`}>
        <DemoRow>
          <Avatar name="Ayu" status="online" />
          <Avatar name="Bima" status="busy" />
          <Avatar name="Citra" status="away" />
          <Avatar name="Dewi" status="offline" />
          <Avatar name="Eko" shape="rounded" size="lg" />
        </DemoRow>
      </ComponentCard>
      <ComponentCard title="Group" code={`<AvatarGroup people={[{ name: "Ayu" }, ...]} max={4} />`}>
        <AvatarGroup
          people={["Ayu", "Bima", "Citra", "Dewi", "Eko", "Fajar"].map((n) => ({ name: n }))}
          max={4}
          size="md"
        />
      </ComponentCard>
    </>
  )
}
