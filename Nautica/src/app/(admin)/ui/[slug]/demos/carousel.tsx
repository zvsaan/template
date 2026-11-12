"use client"

import { Carousel, ComponentCard } from "@/components/ui"

export default function Carousels() {
  const slide = (c: string, t: string) => (
    <div className={`flex h-full items-center justify-center bg-gradient-to-br ${c} text-3xl font-bold text-white`}>
      {t}
    </div>
  )
  return (
    <>
      <ComponentCard title="Panah + titik" code={`<Carousel slides={[<img … />, …]} />`}>
        <Carousel
          slides={[
            slide("from-primary-500 to-indigo-500", "Slide 1"),
            slide("from-accent-400 to-info-500", "Slide 2"),
            slide("from-success-500 to-info-500", "Slide 3"),
          ]}
        />
      </ComponentCard>
      <ComponentCard title="Auto-play 3 detik, tanpa panah" code={`<Carousel autoPlay={3000} showArrows={false} />`}>
        <Carousel
          showArrows={false}
          autoPlay={3000}
          aspect="aspect-[16/5]"
          slides={[slide("from-violet-500 to-pink-500", "Auto 1"), slide("from-info-500 to-primary-500", "Auto 2")]}
        />
      </ComponentCard>
    </>
  )
}
