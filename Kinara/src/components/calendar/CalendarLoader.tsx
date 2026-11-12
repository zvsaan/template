"use client";

import dynamic from "next/dynamic";

/**
 * Kalender bergantung pada "hari ini", yang bisa berbeda antara saat render
 * di server dan di browser (hydration mismatch). Karena itu hanya di-render
 * di browser.
 */
const Calendar = dynamic(() => import("./Calendar"), {
  ssr: false,
  loading: () => <div className="h-[720px] animate-pulse rounded-2xl border border-(--border-default) bg-(--surface-card)" />,
});

export default Calendar;
