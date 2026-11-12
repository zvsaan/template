import dynamic from "next/dynamic"
import type { ComponentType } from "react"

import { Skeleton } from "@/components/ui/feedback"

const loading = () => (
  <div className="grid gap-6 xl:grid-cols-2">
    <Skeleton className="h-64 rounded-[var(--radius-card)]" />
    <Skeleton className="h-64 rounded-[var(--radius-card)]" />
  </div>
)

/** Registry demo: tiap slug = modul terpisah yang dimuat saat dibutuhkan (code-splitting). */
export const DEMOS: Record<string, { title: string; component: ComponentType }> = {
  otp: { title: "OTP Input", component: dynamic(() => import("./demos/otp"), { loading }) },
  "color-picker": { title: "Color Picker", component: dynamic(() => import("./demos/color-picker"), { loading }) },
  "rich-text": { title: "Rich Text Editor", component: dynamic(() => import("./demos/rich-text"), { loading }) },
  kanban: { title: "Kanban Board", component: dynamic(() => import("./demos/kanban"), { loading }) },
  alerts: { title: "Alerts", component: dynamic(() => import("./demos/alerts"), { loading }) },
  avatars: { title: "Avatars", component: dynamic(() => import("./demos/avatars"), { loading }) },
  badges: { title: "Badges", component: dynamic(() => import("./demos/badges"), { loading }) },
  breadcrumb: { title: "Breadcrumb", component: dynamic(() => import("./demos/breadcrumb"), { loading }) },
  buttons: { title: "Buttons", component: dynamic(() => import("./demos/buttons"), { loading }) },
  "button-group": { title: "Button Group", component: dynamic(() => import("./demos/button-group"), { loading }) },
  cards: { title: "Cards", component: dynamic(() => import("./demos/cards"), { loading }) },
  carousel: { title: "Carousel", component: dynamic(() => import("./demos/carousel"), { loading }) },
  dropdowns: { title: "Dropdowns", component: dynamic(() => import("./demos/dropdowns"), { loading }) },
  modals: { title: "Modals & Dialog", component: dynamic(() => import("./demos/modals"), { loading }) },
  notifications: {
    title: "Notifications & Toast",
    component: dynamic(() => import("./demos/notifications"), { loading }),
  },
  pagination: { title: "Pagination", component: dynamic(() => import("./demos/pagination"), { loading }) },
  popovers: { title: "Popovers", component: dynamic(() => import("./demos/popovers"), { loading }) },
  progress: { title: "Progress", component: dynamic(() => import("./demos/progress"), { loading }) },
  spinners: { title: "Spinners & Skeleton", component: dynamic(() => import("./demos/spinners"), { loading }) },
  tabs: { title: "Tabs", component: dynamic(() => import("./demos/tabs"), { loading }) },
  tooltips: { title: "Tooltips", component: dynamic(() => import("./demos/tooltips"), { loading }) },
  accordion: { title: "Accordion", component: dynamic(() => import("./demos/accordion"), { loading }) },
  stepper: { title: "Stepper", component: dynamic(() => import("./demos/stepper"), { loading }) },
  rating: { title: "Rating", component: dynamic(() => import("./demos/rating"), { loading }) },
  slider: { title: "Slider", component: dynamic(() => import("./demos/slider"), { loading }) },
  timeline: { title: "Timeline", component: dynamic(() => import("./demos/timeline"), { loading }) },
  typography: { title: "Typography", component: dynamic(() => import("./demos/typography"), { loading }) },
  "data-table": { title: "Data Table", component: dynamic(() => import("./demos/data-table"), { loading }) },
}
