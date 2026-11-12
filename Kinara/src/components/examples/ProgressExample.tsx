"use client";

import { useState } from "react";
import ComponentCard from "@/components/common/ComponentCard";
import { CircularProgress, Progress } from "@/components/ui/progress/Progress";
import Rating from "@/components/ui/rating/Rating";
import Slider from "@/components/ui/slider/Slider";

export default function ProgressExample() {
  const [slider, setSlider] = useState(40);
  const [rating, setRating] = useState(3.5);

  return (
    <div className="space-y-6">
      <ComponentCard title="Linear Progress">
        <div className="space-y-4">
          <Progress value={75} color="primary" showLabel />
          <Progress value={50} color="emerald" showLabel />
          <Progress value={30} color="warning" showLabel striped />
          <Progress value={90} color="accent" size="lg" showLabel />
        </div>
      </ComponentCard>
      <ComponentCard title="Circular Progress">
        <div className="flex flex-wrap items-center gap-6">
          <CircularProgress value={75} color="primary" />
          <CircularProgress value={45} color="emerald" />
          <CircularProgress value={88} color="accent" size={100} strokeWidth={10} />
        </div>
      </ComponentCard>
      <ComponentCard title="Slider">
        <div className="space-y-6">
          <Slider label="Volume" value={slider} min={0} max={100} showValue onChange={setSlider} />
          <Slider label="Disabled" value={30} min={0} max={100} disabled onChange={() => {}} />
        </div>
      </ComponentCard>
      <ComponentCard title="Rating">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Rating value={rating} allowHalf onChange={setRating} />
            <span className="text-sm text-(--text-caption)">{rating} / 5</span>
          </div>
          <Rating value={4} readonly size="sm" />
          <Rating value={5} readonly size="lg" color="var(--color-emerald)" />
        </div>
      </ComponentCard>
    </div>
  );
}
