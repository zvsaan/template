"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import { useChartColors } from "./useChartColors";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface DonutChartProps {
  series: number[];
  labels: string[];
  height?: number | string;
  type?: "donut" | "pie";
  colors?: string[];
  /** Pemformat nilai untuk tooltip, mis. rupiah. */
  valueFormatter?: (value: number) => string;
  /** Pemformat angka total di tengah donut. Default: ribuan dipisah titik ala id-ID. */
  totalFormatter?: (value: number) => string;
  className?: string;
  /** dipanggil saat satu potongan (slice) diklik — index & label sesuai urutan `labels` */
  onSliceClick?: (index: number, label: string) => void;
  /** Sembunyikan legenda bawaan bila halaman sudah punya daftar berlabel sebagai legendanya. */
  legenda?: boolean;
  /**
   * Label persen hanya untuk potongan selebar ini ke atas — label di irisan
   * tipis saling bertumpuk. Nilainya tetap ada di tooltip.
   */
  labelMinPersen?: number;
  /** Matikan label persen di dalam irisan bila persennya sudah tertulis di daftar samping. */
  labelPersen?: boolean;
}

const DonutChart: React.FC<DonutChartProps> = ({
  series,
  labels,
  height = 320,
  type = "donut",
  colors: colorsProp,
  valueFormatter,
  totalFormatter = (value) => value.toLocaleString("id-ID"),
  className = "",
  onSliceClick,
  legenda = true,
  labelMinPersen = 4,
  labelPersen = true,
}) => {
  const colors = useChartColors(colorsProp);
  const options: ApexOptions = {
    colors,
    labels,
    chart: {
      fontFamily: "Outfit, sans-serif",
      type,
      background: "transparent",
      animations: { enabled: true, speed: 600 },
      // Kalau `events` diisi eksplisit `undefined`, ApexCharts menimpa default
      // internalnya (chart.events.beforeMount dkk jadi benar-benar undefined,
      // bukan "tidak diisi") lalu crash saat mounting. Jadi key ini hanya
      // disertakan sama sekali kalau memang ada handler-nya.
      ...(onSliceClick
        ? {
            events: {
              dataPointSelection: (_event, _chartContext, config) => {
                const index = config.dataPointIndex;
                if (index >= 0) onSliceClick(index, labels[index]);
              },
            },
          }
        : {}),
    },
    stroke: { width: 2, colors: ["var(--surface-card)"] },
    dataLabels: {
      enabled: labelPersen,
      formatter: (persen: number) => (persen >= labelMinPersen ? `${persen.toFixed(1)}%` : ""),
      style: { fontFamily: "Outfit", fontSize: "12px", fontWeight: 600 },
      dropShadow: { enabled: false },
    },
    legend: {
      show: legenda,
      position: "bottom",
      fontFamily: "Outfit",
      fontSize: "12px",
      fontWeight: 500,
      labels: { colors: "var(--text-body)" },
      markers: { size: 6, shape: "circle", offsetX: -4 },
      itemMargin: { horizontal: 8, vertical: 4 },
    },
    plotOptions: {
      pie: {
        expandOnClick: true,
        donut: {
          size: "64%",
          labels: {
            show: type === "donut",
            name: { fontFamily: "Outfit", fontSize: "13px", color: "var(--text-caption)" },
            value: {
              fontFamily: "Outfit",
              fontSize: "26px",
              fontWeight: 700,
              color: "var(--text-heading)",
              formatter: (value: string) => totalFormatter(Number(value)),
            },
            total: {
              show: true,
              label: "Total",
              fontFamily: "Outfit",
              color: "var(--text-caption)",
              fontSize: "12px",
              formatter: (w: { globals: { seriesTotals: number[] } }) =>
                totalFormatter(w.globals.seriesTotals.reduce((a, b) => a + b, 0)),
            },
          },
        },
      },
    },
    tooltip: {
      theme: "light",
      style: { fontFamily: "Outfit" },
      ...(valueFormatter ? { y: { formatter: (v: number) => valueFormatter(v) } } : {}),
    },
  };

  return (
    <div className={`w-full ${className}`}>
      <ReactApexChart options={options} series={series} type={type} height={height} width="100%" />
    </div>
  );
};

export default DonutChart;
