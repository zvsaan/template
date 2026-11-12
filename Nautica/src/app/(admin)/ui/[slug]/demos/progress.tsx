"use client"

import { ComponentCard, DemoRow, Progress, ProgressRing, StackedProgress } from "@/components/ui"

export default function Progresses() {
  return (
    <>
      <ComponentCard
        title="Bar"
        description="4 ukuran, label, nilai, striped, indeterminate, nilai di dalam."
        code={`<Progress value={72} label="Unggahan" showValue striped />`}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Progress label="Primary" value={72} showValue />
          <Progress label="Accent" value={45} tone="accent" showValue size="lg" inside />
          <Progress label="Success xs" value={90} tone="success" size="xs" showValue />
          <Progress label="Danger" value={20} tone="danger" showValue />
          <Progress label="Striped" value={60} striped showValue />
          <Progress label="Indeterminate" value={0} indeterminate />
        </div>
      </ComponentCard>
      <ComponentCard
        title="Ring & Stacked"
        code={`<ProgressRing value={62} />\n<StackedProgress segments={[{ value: 45, label: "Foto" }, …]} />`}
      >
        <DemoRow>
          <ProgressRing value={62} />
          <ProgressRing value={30} tone="accent" />
          <ProgressRing value={85} tone="success" size={96} strokeWidth={9} />
          <ProgressRing value={50} tone="info" size={56} strokeWidth={5}>
            ½
          </ProgressRing>
        </DemoRow>
        <StackedProgress
          className="mt-4"
          segments={[
            { value: 45, label: "Foto", tone: "primary" },
            { value: 25, label: "Video", tone: "accent" },
            { value: 15, label: "Dokumen", tone: "success" },
          ]}
        />
      </ComponentCard>
    </>
  )
}
