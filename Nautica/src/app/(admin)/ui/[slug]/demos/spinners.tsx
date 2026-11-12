"use client"

import { Button, ComponentCard, DemoRow, Skeleton, Spinner } from "@/components/ui"

export default function Spinners() {
  return (
    <>
      <ComponentCard title="Spinner" code={`<Spinner size="lg" />`}>
        <DemoRow>
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" />
          <Button isLoading>Tombol memuat</Button>
        </DemoRow>
      </ComponentCard>
      <ComponentCard title="Skeleton" code={`<Skeleton className="h-4 w-1/2" />`}>
        <div className="flex gap-3">
          <Skeleton className="size-12 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </ComponentCard>
    </>
  )
}
